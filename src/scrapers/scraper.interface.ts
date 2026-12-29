import { NewsItem, NewsQuery } from "../types/news";

export interface NewsScraper {
  id: string;
  name: string;
  region: "national" | "international";

  getLatest(query?: NewsQuery): Promise<NewsItem[]>;

  search(keyword: string, query?: NewsQuery): Promise<NewsItem[]>;
}
