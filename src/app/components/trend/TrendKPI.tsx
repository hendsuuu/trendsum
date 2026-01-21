"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function TrendKPI({
  loading,
  kpi,
}: {
  loading: boolean;
  kpi: { totalTopics: number; bestScore: number; topTopic: string };
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="rounded-2xl">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground">Total Topics</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-8 w-24 rounded-xl" />
          ) : (
            <div className="text-2xl font-semibold">{kpi.totalTopics}</div>
          )}
          <div className="mt-2 text-xs text-muted-foreground">
            Topik yang tersedia untuk periode ini
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground">Top Topic</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-8 w-full max-w-[220px] rounded-xl" />
          ) : (
            <div className="text-2xl font-semibold truncate">{kpi.topTopic}</div>
          )}
          <div className="mt-2 text-xs text-muted-foreground">
            Topik dengan skor tertinggi
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground">Best Score</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-8 w-24 rounded-xl" />
          ) : (
            <div className="text-2xl font-semibold">{kpi.bestScore}</div>
          )}
          <div className="mt-2 text-xs text-muted-foreground">
            Normalized score (0–100)
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
