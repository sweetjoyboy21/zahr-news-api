import { Router } from "express";
import { newsController } from "../controllers/news.controller";

const router = Router();

router.get("/", (req, res) => newsController.all(req, res));
router.get("/latest", (req, res) => newsController.latest(req, res));
router.get("/national", (req, res) => newsController.national(req, res));
router.get("/international", (req, res) =>
  newsController.international(req, res)
);
router.get("/search", (req, res) => newsController.search(req, res));
router.get("/category/:category", (req, res) =>
  newsController.category(req, res)
);
router.get("/source/:source", (req, res) =>
  newsController.source(req, res)
);
router.get("/detail", (req, res) => newsController.detail(req, res));

export default router;
