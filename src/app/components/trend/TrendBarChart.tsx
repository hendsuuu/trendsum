"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export default function TrendBarChart({
  data,
  loading,
}: {
  data: { topic: string; score: number }[];
  loading: boolean;
}) {
  if (loading) return <Skeleton className="h-[260px] w-full rounded-xl" />;

  const sliced = data.slice(0, 10).map((d) => ({
    ...d,
    topic: d.topic.length > 14 ? d.topic.slice(0, 14) + "…" : d.topic,
  }));

  return (
    <div className="h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={sliced}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />

          <XAxis
            dataKey="topic"
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            axisLine={{ stroke: "var(--border)" }}
            tickLine={false}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            axisLine={{ stroke: "var(--border)" }}
            tickLine={false}
          />

          <Tooltip
            contentStyle={{
              background: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              color: "var(--popover-foreground)",
              fontSize: 12,
            }}
          />

          <Bar
            dataKey="score"
            fill="var(--chart-1)"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
