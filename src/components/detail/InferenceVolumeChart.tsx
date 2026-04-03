"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DailyMetric } from "@/lib/types";

export function InferenceVolumeChart({ data }: { data: DailyMetric[] }) {
  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader><CardTitle>Inference Volume</CardTitle></CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="date" hide />
            <YAxis tick={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="requestCount" fill="#34d399" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
