import { providers } from "../config/providers";
import { NewsItem, NewsRegion } from "../types/news";
import { rssService } from "./rss.service";
import { cache } from "./cache.service";
import { env } from "../config/env";

export interface ListOptions {
  page?: number;
  limit?: number;
  category?: string;
  keyword?: string;
}

function uniqueNews(items: NewsItem[]): NewsItem[] {
  const seen = new Set<string>();

  return items.filter((item) => {
    const key = item.url.replace(/\/$/, "").toLowerCase();

    if (seen.has(key)) return false;

    seen.add(key);
    return true;
  });
}

class NewsService {
  private async getCachedAll(): Promise<NewsItem[]> {
    const cached = cache.get<NewsItem[]>("news:all");

    if (cached) return cached;

    const data = uniqueNews(await rssService.getAll());

    cache.set("news:all", data, Math.min(env.cacheTTL, 120));

    return data;
  }

  async list(options: ListOptions = {}) {
    let items = await this.getCachedAll();

    if (options.category) {
      const category = options.category.toLowerCase();

      items = items.filter((item) =>
        `${item.category || ""} ${item.title} ${item.description || ""}`
          .toLowerCase()
          .includes(category)
      );
    }

    if (options.keyword) {
      const keyword = options.keyword.toLowerCase();

      items = items.filter((item) =>
        `${item.title} ${item.description || ""} ${item.category || ""} ${item.source}`
          .toLowerCase()
          .includes(keyword)
      );
    }

    const total = items.length;
    const page = Math.max(1, options.page || 1);
    const limit = Math.min(
      env.maxLimit,
      Math.max(1, options.limit || 20)
    );

    const start = (page - 1) * limit;

    return {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: items.slice(start, start + limit)
    };
  }

  async byRegion(region: NewsRegion, options: ListOptions = {}) {
    const all = await this.getCachedAll();
    const filtered = all.filter((item) => item.region === region);

    return this.paginate(filtered, options);
  }

  async bySource(sourceId: string, options: ListOptions = {}) {
    const provider = providers.find(
      (item) => item.id === sourceId.toLowerCase()
    );

    if (!provider) {
      throw new Error(`Provider '${sourceId}' not found`);
    }

    const items = await rssService.fetchProvider(provider);

    return this.paginate(items, options);
  }

  async search(keyword: string, options: ListOptions = {}) {
    if (!keyword.trim()) {
      throw new Error("Search keyword is required");
    }

    const all = await this.getCachedAll();
    const q = keyword.toLowerCase();

    const filtered = all.filter((item) =>
      `${item.title} ${item.description || ""} ${item.category || ""} ${item.source}`
        .toLowerCase()
        .includes(q)
    );

    return this.paginate(filtered, options);
  }

  async category(category: string, options: ListOptions = {}) {
    return this.list({ ...options, category });
  }

  private paginate(items: NewsItem[], options: ListOptions) {
    const total = items.length;
    const page = Math.max(1, options.page || 1);
    const limit = Math.min(
      env.maxLimit,
      Math.max(1, options.limit || 20)
    );

    return {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: items.slice((page - 1) * limit, page * limit)
    };
  }
}

export const newsService = new NewsService();
