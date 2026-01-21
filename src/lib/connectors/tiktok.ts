import { NormalizedTrend } from "../types";
import { mockTrend } from "./mock";

export async function fetchTikTokTrends(
  region: string,
  timeWindow: string,
): Promise<NormalizedTrend> {
  // TODO: ganti dengan sumber data TikTok yang kamu pilih (API/partner/aggregator)
  return mockTrend("tiktok", region, timeWindow);
}
