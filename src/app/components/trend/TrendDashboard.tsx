// components/trend/TrendDashboard.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import TrendFilters from "./TrendFilters";
import TrendKPI from "./TrendKPI";
import TrendAreaChart from "./TrendAreaChart";
import TrendBarChart from "./TrendBarChart";
import TrendTable from "./TrendTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Platform = "google" | "tiktok" | "instagram" | "facebook";

type TrendTopic = { topic: string; score: number; delta?: number; category?: string };
type TrendPoint = { ts: string; value: number };

type TrendResponse = {
  platform: Platform;
  region: string;
  timeWindow: string;
  topTopics: TrendTopic[];
  timeseries: TrendPoint[];
};

export default function TrendDashboard({ platform }: { platform: Platform }) {
  const [region, setRegion] = useState("ID");
  const [timeWindow, setTimeWindow] = useState("7d");
  const [data, setData] = useState<TrendResponse | null>(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(`/api/trends?platform=${platform}&region=${region}&timeWindow=${timeWindow}`, {
        cache: "no-store",
      });
      const json = (await res.json()) as TrendResponse;
      setData(json);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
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
