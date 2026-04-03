"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DailyMetric } from "@/lib/types";

export function CostCarbonChart({ data }: { data: DailyMetric[] }) {
  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader><CardTitle>Cost vs Carbon Correlation</CardTitle></CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="date" tick={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: 11 }} />
            <YAxis yAxisId="left" tick={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: 11 }} />
            <Tooltip />
            <Line yAxisId="left" type="monotone" dataKey="costUsd" stroke="#10b981" strokeWidth={2} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="co2eKg" stroke="#f59e0b" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
