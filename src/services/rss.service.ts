import axios from "axios";
import Parser from "rss-parser";
import { providers, ProviderConfig } from "../config/providers";
import { NewsItem } from "../types/news";
import { env } from "../config/env";
import { cache } from "./cache.service";
import { normalizeItem } from "../utils/normalize";

const parser = new Parser({
  timeout: env.requestTimeout,
  headers: {
    "User-Agent": "ZahrNewsAPI/1.0 (+RSS aggregator)"
  },
  customFields: {
    item: [
      ["media:content", "media:content", { keepArray: false }],
      ["media:thumbnail", "media:thumbnail", { keepArray: false }],
      ["dc:creator", "dc:creator"]
    ]
  }
});

export interface ProviderResult {
  provider: string;
  providerId: string;
  region: string;
  success: boolean;
  total: number;
  error?: string;
  data: NewsItem[];
}

class RSSService {
  async fetchProvider(provider: ProviderConfig): Promise<NewsItem[]> {
    const key = `rss:${provider.id}`;
    const cached = cache.get<NewsItem[]>(key);

    if (cached) return cached;

    const response = await axios.get<string>(provider.feedUrl, {
      timeout: env.requestTimeout,
      responseType: "text",
      maxContentLength: 5 * 1024 * 1024,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; ZahrNewsAPI/1.0)",
        Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, */*"
      }
    });

    const feed = await parser.parseString(response.data);

    const items = (feed.items || [])
      .map((item) => normalizeItem(item, provider))
      .filter((item): item is NewsItem => item !== null);

    cache.set(key, items, env.cacheTTL);

    return items;
  }

  async fetchOne(provider: ProviderConfig): Promise<ProviderResult> {
    try {
      const data = await this.fetchProvider(provider);

      return {
        provider: provider.name,
        providerId: provider.id,
        region: provider.region,
        success: true,
        total: data.length,
        data
      };
    } catch (err) {
      return {
        provider: provider.name,
        providerId: provider.id,
        region: provider.region,
        success: false,
        total: 0,
        error: err instanceof Error ? err.message : "Unknown RSS error",
        data: []
      };
    }
  }

  async fetchMany(
    selected: ProviderConfig[]
  ): Promise<ProviderResult[]> {
    return Promise.all(selected.map((provider) => this.fetchOne(provider)));
  }

  async getAll(): Promise<NewsItem[]> {
    const results = await this.fetchMany(
      providers.filter((provider) => provider.enabled)
    );

    return results
      .flatMap((result) => result.data)
      .sort((a, b) => {
        const dateA = a.publishedAt
          ? new Date(a.publishedAt).getTime()
          : 0;
        const dateB = b.publishedAt
          ? new Date(b.publishedAt).getTime()
          : 0;
        return dateB - dateA;
      });
  }
}

export const rssService = new RSSService();
