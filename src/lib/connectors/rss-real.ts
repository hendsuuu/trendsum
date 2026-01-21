import Parser from "rss-parser";
import { NormalizedTrend } from "@/lib/types";

const parser = new Parser();

// contoh sources (kamu bisa tambah)
const feeds = [
  { name: "Antara", url: "https://www.antaranews.com/rss/terkini.xml", category: "news" },
  { name: "CNBC Indonesia", url: "https://www.cnbcindonesia.com/rss", category: "business" },
];

function scoreByRecency(pubDate?: string) {
  if (!pubDate) return 40;
  const t = new Date(pubDate).getTime();
  const diffH = (Date.now() - t) / (1000 * 60 * 60);
  if (diffH < 6) return 95;
  if (diffH < 24) return 80;
  if (diffH < 72) return 65;
  return 50;
}

// MVP: “topic” = judul artikel (nanti bisa di-cluster jadi keyword)
export async function fetchRssTrendsReal(region: string, timeWindow: string): Promise<NormalizedTrend> {
  const items: { topic: string; score: number; category?: string; sourceUrl?: string }[] = [];

  for (const f of feeds) {
    const feed = await parser.parseURL(f.url);
    (feed.items ?? []).slice(0, 10).forEach((it) => {
      items.push({
        topic: it.title ?? "Untitled",
        score: scoreByRecency(it.pubDate),
        category: f.category,
        sourceUrl: it.link ?? undefined,
      });
    });
  }

  // urutkan
  const topTopics = items.sort((a, b) => b.score - a.score).slice(0, 20);

  return {
    platform: "rss",
    region,
    timeWindow,
    topTopics: topTopics.map((t) => ({ ...t, delta: undefined })),
    timeseries: [],
    updatedAt: new Date().toISOString(),
  };
}
