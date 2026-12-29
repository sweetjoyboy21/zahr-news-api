import axios from "axios";
import * as cheerio from "cheerio";
import { providers } from "../config/providers";
import { env } from "../config/env";

function allowedHost(hostname: string): boolean {
  return providers.some((provider) => {
    const host = new URL(provider.website).hostname;
    return hostname === host || hostname.endsWith(`.${host}`);
  });
}

function getMeta($: cheerio.CheerioAPI, selectors: string[]): string | null {
  for (const selector of selectors) {
    const value = $(selector).attr("content");
    if (value?.trim()) return value.trim();
  }

  return null;
}

class ArticleService {
  async getMetadata(rawUrl: string) {
    let url: URL;

    try {
      url = new URL(rawUrl);
    } catch {
      throw new Error("Invalid article URL");
    }

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("Only HTTP and HTTPS URLs are allowed");
    }

    if (!allowedHost(url.hostname)) {
      throw new Error("Article domain is not in the supported provider list");
    }

    const response = await axios.get<string>(url.toString(), {
      timeout: env.requestTimeout,
      responseType: "text",
      maxContentLength: 5 * 1024 * 1024,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; ZahrNewsAPI/1.0)",
        Accept: "text/html,application/xhtml+xml"
      }
    });

    const $ = cheerio.load(response.data);

    const title =
      getMeta($, [
        'meta[property="og:title"]',
        'meta[name="twitter:title"]'
      ]) || $("title").first().text().trim() || null;

    const description = getMeta($, [
      'meta[property="og:description"]',
      'meta[name="description"]',
      'meta[name="twitter:description"]'
    ]);

    const image = getMeta($, [
      'meta[property="og:image"]',
      'meta[name="twitter:image"]'
    ]);

    const author = getMeta($, [
      'meta[name="author"]',
      'meta[property="article:author"]'
    ]);

    const publishedAt = getMeta($, [
      'meta[property="article:published_time"]',
      'meta[name="date"]',
      'meta[name="pubdate"]'
    ]);

    const provider = providers.find((item) => {
      const host = new URL(item.website).hostname;
      return url.hostname === host || url.hostname.endsWith(`.${host}`);
    });

    return {
      title,
      description,
      imageUrl: image ? new URL(image, url).toString() : null,
      url: url.toString(),
      source: provider?.name || url.hostname,
      author,
      publishedAt,
      canonicalUrl: $('link[rel="canonical"]').attr("href") || url.toString()
    };
  }
}

export const articleService = new ArticleService();
