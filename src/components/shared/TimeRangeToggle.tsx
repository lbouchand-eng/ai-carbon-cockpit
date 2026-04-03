"use client";

import { Toggle } from "@/components/ui/toggle";
import { useTimeRange } from "@/hooks/useTimeRange";
import { TimeRange } from "@/lib/types";

const OPTIONS: TimeRange[] = ["month", "year"];

export function TimeRangeToggle() {
  const { timeRange, setTimeRange } = useTimeRange();
  return (
    <div className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/70 p-1">
      {OPTIONS.map((option) => (
        <Toggle
          key={option}
          pressed={timeRange === option}
          onPressedChange={() => setTimeRange(option)}
          variant="outline"
          size="sm"
          className="border-slate-700 text-slate-200"
        >
          {option.toUpperCase()}
        </Toggle>
      ))}
    </div>
  );
}
