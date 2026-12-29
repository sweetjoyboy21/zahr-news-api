export type NewsRegion = "national" | "international";

export interface NewsItem {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  url: string;
  source: string;
  sourceId: string;
  author: string | null;
  category: string | null;
  publishedAt: string | null;
  region: NewsRegion;
}

export interface NewsQuery {
  page?: number;
  limit?: number;
  category?: string;
  keyword?: string;
}
