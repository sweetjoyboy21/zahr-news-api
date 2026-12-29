import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || "production",
  apiName: process.env.API_NAME || "Zahr News API",
  apiVersion: process.env.API_VERSION || "1.0.0",
  cacheTTL: Number(process.env.CACHE_TTL || 300),
  requestTimeout: Number(process.env.REQUEST_TIMEOUT || 15000),
  maxLimit: Number(process.env.MAX_LIMIT || 100)
};
