export const swaggerDocument = {
  openapi: "3.0.3",
  info: {
    title: "Zahr News API",
    version: "1.0.0",
    description:
      "Multi-source National and International News RSS Aggregator API"
  },
  servers: [
    {
      url: "/",
      description: "Current server"
    }
  ],
  tags: [
    { name: "News", description: "News endpoints" },
    { name: "Sources", description: "News provider endpoints" },
    { name: "System", description: "System endpoints" }
  ],
  paths: {
    "/api/news": {
      get: {
        tags: ["News"],
        summary: "Get all news",
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 20 } }
        ],
        responses: { "200": { description: "News list" } }
      }
    },
    "/api/news/latest": {
      get: {
        tags: ["News"],
        summary: "Get latest news",
        responses: { "200": { description: "Latest news" } }
      }
    },
    "/api/news/national": {
      get: {
        tags: ["News"],
        summary: "Get Indonesian national news",
        responses: { "200": { description: "National news" } }
      }
    },
    "/api/news/international": {
      get: {
        tags: ["News"],
        summary: "Get international news",
        responses: { "200": { description: "International news" } }
      }
    },
    "/api/news/search": {
      get: {
        tags: ["News"],
        summary: "Search news",
        parameters: [
          {
            name: "q",
            in: "query",
            required: true,
            schema: { type: "string" }
          }
        ],
        responses: { "200": { description: "Search results" } }
      }
    },
    "/api/news/category/{category}": {
      get: {
        tags: ["News"],
        summary: "Get news by category",
        parameters: [
          {
            name: "category",
            in: "path",
            required: true,
            schema: { type: "string" }
          }
        ],
        responses: { "200": { description: "Category news" } }
      }
    },
    "/api/news/source/{source}": {
      get: {
        tags: ["News"],
        summary: "Get news from provider",
        parameters: [
          {
            name: "source",
            in: "path",
            required: true,
            schema: { type: "string" }
          }
        ],
        responses: { "200": { description: "Provider news" } }
      }
    },
    "/api/news/detail": {
      get: {
        tags: ["News"],
        summary: "Extract article metadata",
        parameters: [
          {
            name: "url",
            in: "query",
            required: true,
            schema: { type: "string", format: "uri" }
          }
        ],
        responses: { "200": { description: "Article metadata" } }
      }
    },
    "/api/sources": {
      get: {
        tags: ["Sources"],
        summary: "List news providers",
        responses: { "200": { description: "Provider list" } }
      }
    },
    "/api/categories": {
      get: {
        tags: ["Sources"],
        summary: "List categories",
        responses: { "200": { description: "Category list" } }
      }
    },
    "/api/providers/status": {
      get: {
        tags: ["System"],
        summary: "Check RSS provider availability",
        responses: { "200": { description: "Provider status" } }
      }
    }
  }
};
