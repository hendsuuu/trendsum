"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Row = {
  topic: string;
  score: number;
  delta?: number;
  category?: string;
};

function DeltaBadge({ delta }: { delta?: number }) {
  if (delta === undefined || delta === null) {
    return <Badge variant="secondary" className="rounded-full">—</Badge>;
  }
  const up = delta >= 0;
  return (
    <Badge
      variant={up ? "default" : "destructive"}
      className="rounded-full"
    >
      {up ? `+${delta}%` : `${delta}%`}
    </Badge>
  );
}

export default function TrendTable({
  data,
  loading,
}: {
  data: Row[];
  loading: boolean;
}) {
  return (
    <Card className="rounded-2xl border-muted/50">
      <CardHeader>
        <CardTitle className="text-base">Top Topics Detail</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
        ) : (
          <div className="rounded-xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">#</TableHead>
                  <TableHead>Topic</TableHead>
                  <TableHead className="w-[100px]">Score</TableHead>
                  <TableHead className="w-[120px]">Delta</TableHead>
                  <TableHead className="w-[140px]">Category</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.slice(0, 20).map((row, idx) => (
                  <TableRow key={`${row.topic}-${idx}`}>
                    <TableCell className="font-medium">{idx + 1}</TableCell>
                    <TableCell className="max-w-[520px] truncate">
                      {row.topic}
                    </TableCell>
                    <TableCell className=" font-semibold">
                      {row.score}
                    </TableCell>
                    <TableCell className="">
                      <DeltaBadge delta={row.delta} />
                    </TableCell>
                    <TableCell>
                      {row.category ? (
                        <Badge variant="secondary" className="rounded-full">
                          {row.category}
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {!loading && data.length === 0 && (
          <div className="text-sm text-muted-foreground mt-3">
            Tidak ada data untuk filter ini.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
