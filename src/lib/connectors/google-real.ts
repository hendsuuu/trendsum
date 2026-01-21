import googleTrends from "google-trends-api";
import { NormalizedTrend } from "@/lib/types";

// mapping timeWindow -> google trends timeframe
function toTimeframe(timeWindow: string) {
  if (timeWindow === "24h") return "now 1-d";
  if (timeWindow === "30d") return "today 1-m";
  return "today 7-d";
}

// region: ID, US, GB. Kalau GLOBAL kosongkan geo
function toGeo(region: string) {
  if (region === "GLOBAL") return "";
  return region;
}

export async function fetchGoogleTrendsReal(region: string, timeWindow: string): Promise<NormalizedTrend> {
  const geo = toGeo(region);
  const timeframe = toTimeframe(timeWindow);

  // 1) Ambil trending searches harian (lebih “trending list”)
  // Catatan: google-trends-api punya beberapa method; kita pakai dailyTrends sebagai MVP
  const raw = await googleTrends.dailyTrends({
    geo: geo || "US",
  });

  const parsed = JSON.parse(raw);
  const days = parsed?.default?.trendingSearchesDays ?? [];
  const list = (days[0]?.trendingSearches ?? []).slice(0, 20);

  // Normalisasi score: dari "traffic" string, atau ranking index
  const topTopics = list.map((it: any, idx: number) => {
    const title = it?.title?.query ?? `topic-${idx}`;
    const url = it?.shareUrl ?? it?.image?.newsUrl;
    // kalau tidak ada metric yang jelas, pakai ranking untuk MVP
    const score = Math.max(0, 100 - idx * 4);
    return {
      topic: title,
      score,
      delta: undefined,
      category: "search",
      sourceUrl: url,
    };
  });

  // 2) timeseries: MVP ambil dari “snapshot history” (dari DB) nanti.
  // Connector cukup kirim timeseries kosong; API layer yang build dari DB snapshots.
  return {
    platform: "google",
    region,
    timeWindow,
    topTopics,
    timeseries: [],
    updatedAt: new Date().toISOString(),
  };
}
