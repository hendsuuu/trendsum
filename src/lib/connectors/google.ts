import { NormalizedTrend } from "../types";
import { mockTrend } from "./mock";

export async function fetchGoogleTrends(
  region: string,
  timeWindow: string,
): Promise<NormalizedTrend> {
  // TODO: ganti dengan Google Trends API/resmi saat siap
  return mockTrend("google", region, timeWindow);
}
