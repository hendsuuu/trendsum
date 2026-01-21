export type Platform = "google" | "tiktok" | "instagram" | "facebook";

export type TrendTopic = {
  topic: string;
  score: number;      // 0-100
  delta?: number;     // % change
  category?: string;
  sourceUrl?: string;
};

export type TrendPoint = {
  ts: string;   // ISO date/time string
  value: number; // 0-100
};

export type NormalizedTrend = {
  platform: Platform;
  region: string;
  timeWindow: string; // "24h" | "7d" | "30d"
  topTopics: TrendTopic[];
  timeseries: TrendPoint[];
  updatedAt: string;
};
