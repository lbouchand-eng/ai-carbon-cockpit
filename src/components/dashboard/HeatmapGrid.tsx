"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UseCaseMetrics } from "@/lib/types";

interface Props {
  useCases: UseCaseMetrics[];
}

function toHeatColor(value: number, max: number) {
  const ratio = value / Math.max(max, 1);
  if (ratio > 0.8) return "bg-red-500/80 animate-pulse-glow";
  if (ratio > 0.6) return "bg-amber-500/70";
  if (ratio > 0.35) return "bg-emerald-500/60";
  return "bg-emerald-900/70";
}

export function HeatmapGrid({ useCases }: Props) {
  const [expanded, setExpanded] = useState(false);
  const sortedUseCases = useMemo(() => [...useCases].sort((a, b) => b.totalCo2eKg - a.totalCo2eKg), [useCases]);
  const displayedUseCases = expanded ? sortedUseCases : sortedUseCases.slice(0, 10);
  const daily = displayedUseCases.flatMap((u) => u.dailyBreakdown.map((d) => d.co2eKg));
  const max = daily.length ? Math.max(...daily) : 0;
  const dates = displayedUseCases[0]?.dailyBreakdown.map((d) => d.date.slice(5)) ?? [];
  const colsClass = `grid-cols-[220px_repeat(${Math.max(dates.length, 1)},minmax(20px,1fr))]`;

  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader>
        <CardTitle>Top Carbon Offenders (CO2e intensity)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <ScrollArea className={expanded ? "max-h-[600px] overflow-x-auto" : "overflow-x-auto"}>
          <div className={`grid min-w-[900px] ${colsClass} gap-1 text-[10px]`}>
          <div />
          {dates.map((d) => (
            <div key={d} className="text-center text-slate-500">{d}</div>
          ))}
          {displayedUseCases.map((u) => (
            <Fragment key={u.useCaseId}>
              <Link key={`${u.useCaseId}-name`} href={`/use-case/${u.useCaseId}`} className="pr-2 text-xs text-slate-300">
                {u.useCaseName}
              </Link>
              {u.dailyBreakdown.map((d, idx) => (
                <Link
                  key={`${u.useCaseId}-${idx}`}
                  href={`/use-case/${u.useCaseId}`}
                  className={`h-4 rounded ${toHeatColor(d.co2eKg, max)}`}
                  title={`${u.useCaseName} ${d.date}: ${(d.co2eKg / 1000).toFixed(2)} tCO2e`}
                />
              ))}
            </Fragment>
          ))}
        </div>
        </ScrollArea>
        <div className="flex justify-end">
          <Button variant="outline" onClick={() => setExpanded((value) => !value)}>
            {expanded ? "Show Top 10 Projects" : `View All ${sortedUseCases.length} Projects`}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
