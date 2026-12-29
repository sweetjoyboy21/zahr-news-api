import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import routes from "./routes";
import { env } from "./config/env";
import { swaggerDocument } from "./config/swagger";

const app = express();

app.disable("x-powered-by");
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  res.json({
    status: true,
    service: env.apiName,
    version: env.apiVersion,
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/", routes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    status: false,
    message: "Endpoint not found"
  });
});

app.use(
  (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
  ) => {
    console.error("[SERVER ERROR]", err.message);

    res.status(500).json({
      status: false,
      message: "Internal server error"
    });
  }
);

app.listen(env.port, "0.0.0.0", () => {
  console.log("==================================");
  console.log(` ${env.apiName} v${env.apiVersion}`);
  console.log("==================================");
  console.log(` Server : http://localhost:${env.port}`);
  console.log(` Docs   : http://localhost:${env.port}/docs`);
  console.log(` Health : http://localhost:${env.port}/health`);
  console.log("==================================");
});

export default app;
