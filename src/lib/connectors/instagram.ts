import { NormalizedTrend } from "../types";
import { mockTrend } from "./mock";

export async function fetchInstagramTrends(
  region: string,
  timeWindow: string,
): Promise<NormalizedTrend> {
  // TODO: ganti dengan Hashtag Search / sumber data yang kamu pilih
  return mockTrend("instagram", region, timeWindow);
}
