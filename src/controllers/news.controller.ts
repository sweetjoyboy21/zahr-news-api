import { Request, Response } from "express";
import { newsService } from "../services/news.service";
import { articleService } from "../services/article.service";
import { rssService } from "../services/rss.service";
import { providers } from "../config/providers";
import { success, failure } from "../utils/response";

function options(req: Request) {
  return {
    page: Number(req.query.page) || 1,
    limit: Number(req.query.limit) || 20
  };
}

function sendResult(res: Response, result: any) {
  return success(res, result.data, {
    total: result.total,
    page: result.page,
    limit: result.limit,
    totalPages: result.totalPages
  });
}

export class NewsController {
  async all(req: Request, res: Response) {
    try {
      return sendResult(res, await newsService.list(options(req)));
    } catch (error) {
      return failure(res, "Failed to fetch news", 502);
    }
  }

  async latest(req: Request, res: Response) {
    try {
      return sendResult(res, await newsService.list(options(req)));
    } catch {
      return failure(res, "Failed to fetch latest news", 502);
    }
  }

  async national(req: Request, res: Response) {
    try {
      return sendResult(
        res,
        await newsService.byRegion("national", options(req))
      );
    } catch {
      return failure(res, "Failed to fetch national news", 502);
    }
  }

  async international(req: Request, res: Response) {
    try {
      return sendResult(
        res,
        await newsService.byRegion("international", options(req))
      );
    } catch {
      return failure(res, "Failed to fetch international news", 502);
    }
  }

  async search(req: Request, res: Response) {
    try {
      const keyword = String(req.query.q || "");

      if (!keyword.trim()) {
        return failure(res, "Query parameter 'q' is required", 400);
      }

      return sendResult(
        res,
        await newsService.search(keyword, options(req))
      );
    } catch {
      return failure(res, "News search failed", 502);
    }
  }

  async category(req: Request, res: Response) {
    try {
      return sendResult(
        res,
        await newsService.category(String(req.params.category), options(req))
      );
    } catch {
      return failure(res, "Failed to fetch category news", 502);
    }
  }

  async source(req: Request, res: Response) {
    try {
      return sendResult(
        res,
        await newsService.bySource(String(req.params.source), options(req))
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : "Source error";
      return failure(
        res,
        message,
        message.includes("not found") ? 404 : 502
      );
    }
  }

  async detail(req: Request, res: Response) {
    try {
      const url = String(req.query.url || "");

      if (!url) {
        return failure(res, "Query parameter 'url' is required", 400);
      }

      const data = await articleService.getMetadata(url);
      return success(res, data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Metadata extraction failed";

      return failure(
        res,
        message,
        message.includes("not found") || message.includes("not in")
          ? 400
          : 502
      );
    }
  }

  async sources(_req: Request, res: Response) {
    const data = providers.map((provider) => ({
      id: provider.id,
      name: provider.name,
      region: provider.region,
      website: provider.website,
      enabled: provider.enabled
    }));

    return success(res, data, { total: data.length });
  }

  async categories(_req: Request, res: Response) {
    const data = [
      "Nasional",
      "Internasional",
      "Politik",
      "Ekonomi",
      "Bisnis",
      "Teknologi",
      "Olahraga",
      "Hiburan",
      "Pendidikan",
      "Kesehatan",
      "Kriminal",
      "Otomotif",
      "Lifestyle",
      "Sains"
    ];

    return success(res, data, { total: data.length });
  }

  async providerStatus(_req: Request, res: Response) {
    const results = await rssService.fetchMany(
      providers.filter((provider) => provider.enabled)
    );

    const data = results.map((item) => ({
      id: item.providerId,
      name: item.provider,
      region: item.region,
      success: item.success,
      total: item.total,
      ...(item.error && { error: item.error })
    }));

    return success(res, data, {
      total: data.length,
      message: "Provider health check completed"
    });
  }
}

export const newsController = new NewsController();
