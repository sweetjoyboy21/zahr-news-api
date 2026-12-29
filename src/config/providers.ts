export interface ProviderConfig {
  id: string;
  name: string;
  region: "national" | "international";
  website: string;
  enabled: boolean;
}

export const providers: ProviderConfig[] = [
  {
    id: "kompas",
    name: "Kompas",
    region: "national",
    website: "https://www.kompas.com",
    enabled: true
  },
  {
    id: "detik",
    name: "Detik",
    region: "national",
    website: "https://www.detik.com",
    enabled: true
  },
  {
    id: "cnn-indonesia",
    name: "CNN Indonesia",
    region: "national",
    website: "https://www.cnnindonesia.com",
    enabled: true
  },
  {
    id: "tempo",
    name: "Tempo",
    region: "national",
    website: "https://www.tempo.co",
    enabled: true
  },
  {
    id: "antara",
    name: "ANTARA",
    region: "national",
    website: "https://www.antaranews.com",
    enabled: true
  },
  {
    id: "liputan6",
    name: "Liputan6",
    region: "national",
    website: "https://www.liputan6.com",
    enabled: true
  },
  {
    id: "cnbc-indonesia",
    name: "CNBC Indonesia",
    region: "national",
    website: "https://www.cnbcindonesia.com",
    enabled: true
  },
  {
    id: "idn-times",
    name: "IDN Times",
    region: "national",
    website: "https://www.idntimes.com",
    enabled: true
  },
  {
    id: "tribunnews",
    name: "Tribunnews",
    region: "national",
    website: "https://www.tribunnews.com",
    enabled: true
  },
  {
    id: "suara",
    name: "Suara.com",
    region: "national",
    website: "https://www.suara.com",
    enabled: true
  },
  {
    id: "bbc",
    name: "BBC News",
    region: "international",
    website: "https://www.bbc.com/news",
    enabled: true
  },
  {
    id: "reuters",
    name: "Reuters",
    region: "international",
    website: "https://www.reuters.com",
    enabled: true
  },
  {
    id: "ap-news",
    name: "Associated Press",
    region: "international",
    website: "https://apnews.com",
    enabled: true
  },
  {
    id: "al-jazeera",
    name: "Al Jazeera",
    region: "international",
    website: "https://www.aljazeera.com",
    enabled: true
  },
  {
    id: "guardian",
    name: "The Guardian",
    region: "international",
    website: "https://www.theguardian.com",
    enabled: true
  },
  {
    id: "cnn",
    name: "CNN",
    region: "international",
    website: "https://edition.cnn.com",
    enabled: true
  },
  {
    id: "dw",
    name: "DW",
    region: "international",
    website: "https://www.dw.com",
    enabled: true
  },
  {
    id: "france24",
    name: "France 24",
    region: "international",
    website: "https://www.france24.com",
    enabled: true
  },
  {
    id: "nhk-world",
    name: "NHK World",
    region: "international",
    website: "https://www3.nhk.or.jp/nhkworld",
    enabled: true
  }
];
