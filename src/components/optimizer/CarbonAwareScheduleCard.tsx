"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CarbonAwareScheduleCard({
  hourlySeries,
  bestWindowStartHour,
  bestWindowEndHour,
  potentialReductionPercent,
}: {
  hourlySeries: Array<{ hour: number; intensity: number }>;
  bestWindowStartHour: number;
  bestWindowEndHour: number;
  potentialReductionPercent: number;
}) {
  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader>
        <CardTitle>Carbon-Aware Scheduling</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlySeries}>
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="intensity">
                {hourlySeries.map((entry) => (
                  <Cell key={entry.hour} fill={entry.intensity > 300 ? "#ef4444" : entry.intensity > 120 ? "#f59e0b" : "#10b981"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="font-mono text-xs text-emerald-300">
          Recommended Window: {bestWindowStartHour.toString().padStart(2, "0")}:00 - {bestWindowEndHour.toString().padStart(2, "0")}:00 ({potentialReductionPercent.toFixed(1)}% lower intensity)
        </p>
      </CardContent>
    </Card>
  );
}
