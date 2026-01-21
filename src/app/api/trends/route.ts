import { NextResponse } from "next/server";
import type { Platform } from "@/lib/types";
import { fetchGoogleTrendsReal } from "@/lib/connectors/google-real";
import { fetchTikTokTrends } from "@/lib/connectors/tiktok";
import { fetchTwitterTrends } from "@/lib/connectors/twitter";
import { fetchFacebookTrends } from "@/lib/connectors/facebook";

// google-trends-api butuh Node, jangan Edge
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

function isPlatform(v: string): v is Platform {
  return v === "google" || v === "tiktok" || v === "twitter" || v === "facebook";
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const platformParam = searchParams.get("platform") || "google";
  const platform: Platform = isPlatform(platformParam) ? platformParam : "google";

  const region = searchParams.get("region") || "ID";
  const timeWindow = searchParams.get("timeWindow") || "7d";

  try {
    let data;

    switch (platform) {
      case "google":
        data = await fetchGoogleTrendsReal(region, timeWindow);
        break;
      case "tiktok":
        data = await fetchTikTokTrends(region, timeWindow);
        break;
      case "twitter":
        data = await fetchTwitterTrends(region, timeWindow);
        break;
      case "facebook":
        data = await fetchFacebookTrends(region, timeWindow);
        break;
    }

    return NextResponse.json(data, {
      status: 200,
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (err: unknown) {
    console.error("[/api/trends] error:", err);

    // Selalu balikin JSON meski error
    return NextResponse.json(
      {
        platform,
        region,
        timeWindow,
        topTopics: [],
        timeseries: [],
        updatedAt: new Date().toISOString(),
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500, headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  }
}
