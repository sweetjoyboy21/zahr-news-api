export type NewsRegion = "national" | "international";

export interface NewsItem {
  title: string;
  description: string | null;
  imageUrl: string | null;
  url: string;
  source: string;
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

export interface NewsResult {
  data: NewsItem[];
  total: number;
  page: number;
  limit: number;
}
