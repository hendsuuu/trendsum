import { NextResponse } from "next/server";
import { Platform } from "@/lib/types";
import { fetchGoogleTrends } from "@/lib/connectors/google";
import { fetchTikTokTrends } from "@/lib/connectors/tiktok";
import { fetchInstagramTrends } from "@/lib/connectors/instagram";
import { fetchFacebookTrends } from "@/lib/connectors/facebook";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const platform = (searchParams.get("platform") || "google") as Platform;
  const region = searchParams.get("region") || "ID";
  const timeWindow = searchParams.get("timeWindow") || "7d";

  let data;
  switch (platform) {
    case "google":
      data = await fetchGoogleTrends(region, timeWindow);
      break;
    case "tiktok":
      data = await fetchTikTokTrends(region, timeWindow);
      break;
    case "instagram":
      data = await fetchInstagramTrends(region, timeWindow);
      break;
    case "facebook":
      data = await fetchFacebookTrends(region, timeWindow);
      break;
    default:
      data = await fetchGoogleTrends(region, timeWindow);
  }

  return NextResponse.json(data);
}
