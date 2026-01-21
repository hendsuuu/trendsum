import googleTrends from "google-trends-api";
import { NormalizedTrend } from "@/lib/types";

type GoogleTrendingItem = {
  title?: { query?: string };
  shareUrl?: string;
  image?: { newsUrl?: string };
};

function looksLikeHtml(s: string) {
  const t = s.trim().toLowerCase();
  return t.startsWith("<!doctype") || t.startsWith("<html") || t.startsWith("<");
}

async function dailyTrendsSafe(geo: string) {
  const raw = await googleTrends.dailyTrends({ geo });
  if (typeof raw === "string" && looksLikeHtml(raw)) {
    throw new Error(`Blocked/captcha for geo=${geo}`);
  }
  return raw;
}

export async function fetchGoogleTrendsReal(
  region: string,
  timeWindow: string
): Promise<NormalizedTrend & { error?: string }> {
  const geoPrimary = region === "GLOBAL" ? "US" : region;

  try {
    let raw: string;

    try {
      raw = await dailyTrendsSafe(geoPrimary);
    } catch {
      // fallback ke US kalau region diblok
      raw = await dailyTrendsSafe("US");
    }

    const parsed = JSON.parse(raw);
    const days = parsed?.default?.trendingSearchesDays ?? [];
    const list: GoogleTrendingItem[] =
      (days[0]?.trendingSearches ?? []).slice(0, 20);

    const topTopics = list.map((it, idx) => ({
      topic: it?.title?.query ?? `topic-${idx}`,
      score: Math.max(0, 100 - idx * 4),
      delta: undefined,
      category: "search",
      sourceUrl: it?.shareUrl ?? it?.image?.newsUrl,
    }));

    return {
      platform: "google",
      region,
      timeWindow,
      topTopics,
      timeseries: [],
      updatedAt: new Date().toISOString(),
    };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return {
      platform: "google",
      region,
      timeWindow,
      topTopics: [],
      timeseries: [],
      updatedAt: new Date().toISOString(),
      error:
        "Google Trends blocked/captcha. Coba refresh beberapa menit lagi atau pakai provider resmi/berbayar. Detail: " +
        msg,
    };
  }
}
