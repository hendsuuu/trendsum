"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { RefreshCcw } from "lucide-react";

export default function TrendFilters({
  region,
  timeWindow,
  onRegionChange,
  onTimeWindowChange,
  onRefresh,
  loading,
}: {
  region: string;
  timeWindow: string;
  onRegionChange: (v: string) => void;
  onTimeWindowChange: (v: string) => void;
  onRefresh: () => void;
  loading: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* LEFT: Filters group */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary" className="rounded-full">
          Filters
        </Badge>

        <div className="w-full sm:w-[220px]">
          <Select value={region} onValueChange={onRegionChange}>
            <SelectTrigger className="rounded-xl cursor-pointer disabled:cursor-not-allowed">
              <SelectValue placeholder="Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ID" className="cursor-pointer">Indonesia (ID)</SelectItem>
              <SelectItem value="US" className="cursor-pointer">United States (US)</SelectItem>
              <SelectItem value="GB" className="cursor-pointer">United Kingdom (GB)</SelectItem>
              <SelectItem value="SG" className="cursor-pointer">Singapore (SG)</SelectItem>
              <SelectItem value="MY" className="cursor-pointer">Malaysia (MY)</SelectItem>
              <SelectItem value="GLOBAL" className="cursor-pointer">Global</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="w-[120px]">
          <Select value={timeWindow} onValueChange={onTimeWindowChange}>
            <SelectTrigger className="rounded-xl cursor-pointer disabled:cursor-not-allowed">
              <SelectValue placeholder="Time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h" className="cursor-pointer">24h</SelectItem>
              <SelectItem value="7d" className="cursor-pointer">7d</SelectItem>
              <SelectItem value="30d" className="cursor-pointer">30d</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* RIGHT: Actions */}
      <div className="flex items-center gap-2 sm:justify-end">
        <Button
          variant="outline"
          className="rounded-xl whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
          onClick={onRefresh}
          disabled={loading}
        >
          <RefreshCcw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>
    </div>
  );
}
