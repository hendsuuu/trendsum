import { NormalizedTrend } from "../types";
import { mockTrend } from "./mock";

export async function fetchFacebookTrends(
  region: string,
  timeWindow: string,
): Promise<NormalizedTrend> {
  // TODO: ganti dengan sumber data FB yang kamu pilih
  return mockTrend("facebook", region, timeWindow);
}
