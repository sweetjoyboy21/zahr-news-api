import crypto from "crypto";
import * as cheerio from "cheerio";
import { NewsItem } from "../types/news";
import { ProviderConfig } from "../config/providers";

export function cleanText(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;

  const $ = cheerio.load(value);
  const text = $.text()
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return text || null;
}

export function absoluteUrl(
  value: string | undefined,
  base: string
): string | null {
  if (!value) return null;

  try {
    const url = new URL(value, base);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function normalizeItem(
  item: any,
  provider: ProviderConfig
): NewsItem | null {
  const title = cleanText(item.title);
  const url = absoluteUrl(item.link, provider.website);

  if (!title || !url) return null;

  const content = [
    item.contentSnippet,
    item.summary,
    item.description,
    item.content
  ].find((value) => typeof value === "string" && value.trim());

  let imageUrl =
    item.enclosure?.url ||
    item.image?.url ||
    item["media:content"]?.url ||
    item["media:thumbnail"]?.url ||
    null;

  if (!imageUrl && typeof item.content === "string") {
    const $ = cheerio.load(item.content);
    imageUrl = $("img").first().attr("src") || null;
  }

  if (!imageUrl && typeof item.description === "string") {
    const $ = cheerio.load(item.description);
    imageUrl = $("img").first().attr("src") || null;
  }

  const categories = Array.isArray(item.categories)
    ? item.categories.join(", ")
    : item.categories;

  const published =
    item.isoDate ||
    item.pubDate ||
    item.published ||
    item.date ||
    null;

  let publishedAt: string | null = null;

  if (published) {
    const date = new Date(published);
    if (!Number.isNaN(date.getTime())) {
      publishedAt = date.toISOString();
    }
  }

  return {
    id: crypto.createHash("sha1").update(url).digest("hex"),
    title,
    description: cleanText(content),
    imageUrl: absoluteUrl(imageUrl || undefined, provider.website),
    url,
    source: provider.name,
    sourceId: provider.id,
    author: cleanText(item.creator || item.author || item["dc:creator"]),
    category: cleanText(categories),
    publishedAt,
    region: provider.region
  };
}
