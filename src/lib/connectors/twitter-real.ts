// src/lib/connectors/twitter-real.ts
import { NormalizedTrend } from "@/lib/types";

export async function fetchTwitterTrendsReal(region: string, timeWindow: string): Promise<NormalizedTrend> {
  const token = process.env.TWITTER_BEARER_TOKEN;
  if (!token) {
    return { platform: "twitter", region, timeWindow, topTopics: [], timeseries: [], updatedAt: new Date().toISOString() };
  }

  // contoh: hitung “trend score” dari volume search keyword (watchlist)
  const watchlist = ["bitcoin", "ai", "umkm", "emas"];
  const results = [];

  for (const q of watchlist) {
    const res = await fetch(
      `https://api.twitter.com/2/tweets/search/recent?query=${encodeURIComponent(q)}&max_results=10`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!res.ok) continue;
    const json = await res.json();
    const count = (json?.meta?.result_count ?? 0) as number;
    results.push({ topic: q, score: Math.min(100, count * 10), category: "social" });
  }

  results.sort((a, b) => b.score - a.score);

  return {
    platform: "twitter",
    region,
    timeWindow,
    topTopics: results.slice(0, 20).map(t => ({ ...t, delta: undefined })),
    timeseries: [],
    updatedAt: new Date().toISOString(),
  };
}
