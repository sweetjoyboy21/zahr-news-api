import { Router } from "express";
import newsRoutes from "./news.routes";
import { newsController } from "../controllers/news.controller";
import { env } from "../config/env";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    status: true,
    name: env.apiName,
    version: env.apiVersion,
    description: "National and International News Scraper API",
    documentation: "/docs",
    endpoints: {
      news: "/api/news",
      latest: "/api/news/latest",
      national: "/api/news/national",
      international: "/api/news/international",
      search: "/api/news/search?q=keyword",
      category: "/api/news/category/:category",
      source: "/api/news/source/:source",
      detail: "/api/news/detail?url=ARTICLE_URL",
      sources: "/api/sources",
      categories: "/api/categories",
      providerStatus: "/api/providers/status"
    }
  });
});

router.use("/api/news", newsRoutes);

router.get("/api/sources", (req, res) =>
  newsController.sources(req, res)
);

router.get("/api/categories", (req, res) =>
  newsController.categories(req, res)
);

router.get("/api/providers/status", (req, res) =>
  newsController.providerStatus(req, res)
);

export default router;
