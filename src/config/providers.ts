export interface ProviderConfig {
  id: string;
  name: string;
  region: "national" | "international";
  website: string;
  feedUrl: string;
  enabled: boolean;
}

export const providers: ProviderConfig[] = [
  // INDONESIA
  {
    id: "antara",
    name: "ANTARA",
    region: "national",
    website: "https://www.antaranews.com",
    feedUrl: "https://www.antaranews.com/rss/terkini.xml",
    enabled: true
  },
  {
    id: "detik",
    name: "Detik",
    region: "national",
    website: "https://www.detik.com",
    feedUrl: "https://news.detik.com/berita/rss",
    enabled: true
  },
  {
    id: "cnn-indonesia",
    name: "CNN Indonesia",
    region: "national",
    website: "https://www.cnnindonesia.com",
    feedUrl: "https://www.cnnindonesia.com/rss",
    enabled: true
  },
  {
    id: "tempo",
    name: "Tempo",
    region: "national",
    website: "https://www.tempo.co",
    feedUrl: "https://www.tempo.co/rss",
    enabled: true
  },
  {
    id: "cnbc-indonesia",
    name: "CNBC Indonesia",
    region: "national",
    website: "https://www.cnbcindonesia.com",
    feedUrl: "https://www.cnbcindonesia.com/rss",
    enabled: true
  },
  {
    id: "liputan6",
    name: "Liputan6",
    region: "national",
    website: "https://www.liputan6.com",
    feedUrl: "https://feed.liputan6.com/rss/news",
    enabled: true
  },
  {
    id: "tribunnews",
    name: "Tribunnews",
    region: "national",
    website: "https://www.tribunnews.com",
    feedUrl: "https://www.tribunnews.com/rss",
    enabled: true
  },
  {
    id: "republika",
    name: "Republika",
    region: "national",
    website: "https://republika.co.id",
    feedUrl: "https://republika.co.id/rss",
    enabled: true
  },
  {
    id: "kumparan",
    name: "Kumparan",
    region: "national",
    website: "https://kumparan.com",
    feedUrl: "https://kumparan.com/feed",
    enabled: true
  },
  {
    id: "kontan",
    name: "Kontan",
    region: "national",
    website: "https://www.kontan.co.id",
    feedUrl: "https://www.kontan.co.id/rss",
    enabled: true
  },
  {
    id: "okezone",
    name: "Okezone",
    region: "national",
    website: "https://www.okezone.com",
    feedUrl: "https://www.okezone.com/rss",
    enabled: true
  },
  {
    id: "sindonews",
    name: "SINDOnews",
    region: "national",
    website: "https://www.sindonews.com",
    feedUrl: "https://nasional.sindonews.com/rss",
    enabled: true
  },
  {
    id: "katadata",
    name: "Katadata",
    region: "national",
    website: "https://katadata.co.id",
    feedUrl: "https://katadata.co.id/rss",
    enabled: true
  },
  {
    id: "jawapos",
    name: "Jawa Pos",
    region: "national",
    website: "https://www.jawapos.com",
    feedUrl: "https://www.jawapos.com/rss/nasional",
    enabled: true
  },
  {
    id: "bbc-indonesia",
    name: "BBC Indonesia",
    region: "national",
    website: "https://www.bbc.com/indonesia",
    feedUrl: "https://feeds.bbci.co.uk/indonesia/rss.xml",
    enabled: true
  },
  {
    id: "dw-indonesia",
    name: "DW Indonesia",
    region: "national",
    website: "https://www.dw.com/id",
    feedUrl: "https://rss.dw.com/xml/rss-ind-all",
    enabled: true
  },
  {
    id: "theconversation-id",
    name: "The Conversation Indonesia",
    region: "national",
    website: "https://theconversation.com/id",
    feedUrl: "https://theconversation.com/id/articles.atom",
    enabled: true
  },
  {
    id: "project-multatuli",
    name: "Project Multatuli",
    region: "national",
    website: "https://projectmultatuli.org",
    feedUrl: "https://projectmultatuli.org/feed/",
    enabled: true
  },

  // INTERNATIONAL
  {
    id: "bbc",
    name: "BBC News",
    region: "international",
    website: "https://www.bbc.com/news",
    feedUrl: "https://feeds.bbci.co.uk/news/world/rss.xml",
    enabled: true
  },
  {
    id: "al-jazeera",
    name: "Al Jazeera",
    region: "international",
    website: "https://www.aljazeera.com",
    feedUrl: "https://www.aljazeera.com/xml/rss/all.xml",
    enabled: true
  },
  {
    id: "guardian",
    name: "The Guardian",
    region: "international",
    website: "https://www.theguardian.com",
    feedUrl: "https://www.theguardian.com/world/rss",
    enabled: true
  },
  {
    id: "dw",
    name: "DW News",
    region: "international",
    website: "https://www.dw.com",
    feedUrl: "https://rss.dw.com/xml/rss-en-all",
    enabled: true
  },
  {
    id: "npr",
    name: "NPR",
    region: "international",
    website: "https://www.npr.org",
    feedUrl: "https://feeds.npr.org/1001/rss.xml",
    enabled: true
  },
  {
    id: "cnbc",
    name: "CNBC International",
    region: "international",
    website: "https://www.cnbc.com",
    feedUrl: "https://www.cnbc.com/id/100727362/device/rss/rss.html",
    enabled: true
  },
  {
    id: "euronews",
    name: "Euronews",
    region: "international",
    website: "https://www.euronews.com",
    feedUrl: "https://www.euronews.com/rss",
    enabled: true
  },
  {
    id: "sky-news",
    name: "Sky News",
    region: "international",
    website: "https://news.sky.com",
    feedUrl: "https://feeds.skynews.com/feeds/rss/world.xml",
    enabled: true
  }
];
