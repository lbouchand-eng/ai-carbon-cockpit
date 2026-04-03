"use client";

import { ResponsiveContainer, Tooltip, Treemap } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UseCaseMetrics } from "@/lib/types";

const BU_COLORS: Record<string, string> = {
  "Customer Experience": "#10b981",
  "Supply Chain": "#f59e0b",
  "R&D": "#3b82f6",
  Corporate: "#ef4444",
};

export function BusinessUnitTreeMap({ useCases }: { useCases: UseCaseMetrics[] }) {
  const grouped = useCases.reduce<Record<string, number>>((acc, item) => {
    acc[item.businessUnit] = (acc[item.businessUnit] ?? 0) + item.totalCo2eTons;
    return acc;
  }, {});
  const data = Object.entries(grouped).map(([name, size]) => ({ name, size, fill: BU_COLORS[name] ?? "#64748b" }));

  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader>
        <CardTitle>Business Unit Emissions Treemap (tCO2e)</CardTitle>
      </CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <Treemap data={data} dataKey="size" stroke="#0f172a" fill="#334155">
            <Tooltip formatter={(value) => `${Number(value ?? 0).toFixed(1)} tCO2e`} />
          </Treemap>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
