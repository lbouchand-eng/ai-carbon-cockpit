"use client";

import { createContext, useContext, useState } from "react";
import { TimeRange } from "@/lib/types";

interface TimeRangeContextValue {
  timeRange: TimeRange;
  setTimeRange: (value: TimeRange) => void;
}

const TimeRangeContext = createContext<TimeRangeContextValue | null>(null);

export function TimeRangeProvider({ children }: { children: React.ReactNode }) {
  const [timeRange, setTimeRange] = useState<TimeRange>("month");
  return (
    <TimeRangeContext.Provider value={{ timeRange, setTimeRange }}>
      {children}
    </TimeRangeContext.Provider>
  );
}

export function useTimeRange() {
  const context = useContext(TimeRangeContext);
  if (!context) throw new Error("useTimeRange must be used within TimeRangeProvider");
  return context;
}
