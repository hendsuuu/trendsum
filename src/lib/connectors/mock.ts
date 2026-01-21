import { NormalizedTrend, Platform } from "../types";

function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

function seededRand(seed: number) {
  // PRNG sederhana, cukup untuk mock
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function makeSeries(days: number, seed: number) {
  const now = new Date();
  let base = 40 + seededRand(seed) * 30;
  const out: { ts: string; value: number }[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const bump = (seededRand(seed + i * 13) - 0.5) * 18;
    base = clamp(base + bump);
    out.push({ ts: d.toISOString().slice(0, 10), value: Math.round(base) });
  }
  return out;
}

export function mockTrend(
  platform: Platform,
  region: string,
  timeWindow: string,
): NormalizedTrend {
  const seed =
    platform.length * 999 + region.length * 77 + timeWindow.length * 13;
  const days = timeWindow === "24h" ? 2 : timeWindow === "30d" ? 30 : 7;

  const platformTopics: Record<Platform, string[]> = {
    google: [
      "ai agent",
      "bbm naik",
      "ihsg",
      "emas",
      "bitcoin",
      "cuaca ekstrem",
      "UMKM",
      "startup",
    ],
    tiktok: [
      "#skincare",
      "#outfit",
      "#mukbang",
      "#viral",
      "#fyp",
      "#healing",
      "#belajar",
      "#review",
    ],
    instagram: [
      "#ootd",
      "#travel",
      "#kuliner",
      "#fitness",
      "#photography",
      "#coffee",
      "#makeup",
      "#design",
    ],
    facebook: [
      "lowongan",
      "promo",
      "komunitas",
      "tips rumah",
      "parenting",
      "otomotif",
      "jual beli",
      "info daerah",
    ],
  };

  const topTopics = platformTopics[platform]
    .map((t, idx) => {
      const s = clamp(55 + seededRand(seed + idx * 101) * 45);
      const d = Math.round((seededRand(seed + idx * 7) - 0.35) * 60);
      return {
        topic: t,
        score: Math.round(s),
        delta: d,
        category: platform === "google" ? "search" : "social",
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);

  return {
    platform,
    region,
    timeWindow,
    topTopics,
    timeseries: makeSeries(days, seed),
    updatedAt: new Date().toISOString(),
  };
}
