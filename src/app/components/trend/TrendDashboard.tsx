"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import TrendFilters from "./TrendFilters";
import TrendKPI from "./TrendKPI";
import TrendAreaChart from "./TrendAreaChart";
import TrendBarChart from "./TrendBarChart";
import TrendTable from "./TrendTable";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Platform = "google" | "tiktok" | "twitter" | "facebook";

type TrendTopic = {
  topic: string;
  score: number;
  delta?: number;
  category?: string;
  sourceUrl?: string;
};

type TrendPoint = { ts: string; value: number };

type TrendResponse = {
  platform: Platform;
  region: string;
  timeWindow: string;
  topTopics: TrendTopic[];
  timeseries: TrendPoint[];
  updatedAt?: string;
  error?: string;
};

export default function TrendDashboard({ platform }: { platform: Platform }) {
  const [region, setRegion] = useState("ID");
  const [timeWindow, setTimeWindow] = useState("7d");
  const [data, setData] = useState<TrendResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  async function load() {
    // batalkan request sebelumnya (kalau user gonta-ganti tab/filter cepat)
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const url = `/api/trends?platform=${encodeURIComponent(
      platform
    )}&region=${encodeURIComponent(region)}&timeWindow=${encodeURIComponent(
      timeWindow
    )}`;

    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch(url, {
        cache: "no-store",
        signal: controller.signal,
      });

      const contentType = res.headers.get("content-type") || "";
      const text = await res.text();

      if (!res.ok) {
        // kalau server balikin JSON error, coba parse agar pesannya bagus
        if (contentType.includes("application/json")) {
          try {
            const j = JSON.parse(text) as { error?: string };
            throw new Error(j.error || `API error ${res.status}`);
          } catch {
            throw new Error(text.slice(0, 200) || `API error ${res.status}`);
          }
        }
        throw new Error(text.slice(0, 200) || `API error ${res.status}`);
      }

      if (!contentType.includes("application/json")) {
        throw new Error(`Non-JSON response: ${text.slice(0, 200)}`);
      }

      const json = JSON.parse(text) as TrendResponse;

      // kalau API return field error tapi status 200, tetap tampilkan
      if (json.error) setErrorMsg(json.error);

      setData(json);
    } catch (err: unknown) {
      // Abort jangan dianggap error
      if (err instanceof DOMException && err.name === "AbortError") return;

      const msg = err instanceof Error ? err.message : "Unknown error";
      setErrorMsg(msg);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    return () => abortRef.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform, region, timeWindow]);

  const kpi = useMemo(() => {
    const top = data?.topTopics?.[0];
    const totalTopics = data?.topTopics?.length ?? 0;
    const bestScore = top?.score ?? 0;
    return { totalTopics, bestScore, topTopic: top?.topic ?? "-" };
  }, [data]);

  return (
    <div className="space-y-4">
      <TrendFilters
        region={region}
        timeWindow={timeWindow}
        onRegionChange={setRegion}
        onTimeWindowChange={setTimeWindow}
        onRefresh={load}
        loading={loading}
      />

      {errorMsg ? (
        <Alert variant="destructive" className="rounded-2xl">
          <AlertTitle>Gagal mengambil data</AlertTitle>
          <AlertDescription className="break-words">
            {errorMsg}
          </AlertDescription>
        </Alert>
      ) : null}

      <TrendKPI loading={loading} kpi={kpi} />

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base">Trend Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <TrendAreaChart loading={loading} data={data?.timeseries ?? []} />
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base">Top Topics</CardTitle>
          </CardHeader>
          <CardContent>
            <TrendBarChart loading={loading} data={data?.topTopics ?? []} />
          </CardContent>
        </Card>
      </div>

      <TrendTable loading={loading} data={data?.topTopics ?? []} />
    </div>
  );
}
