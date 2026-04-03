"use client";

import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrajectoryPoint } from "@/lib/types";

export function TrajectoryChart({ data, budgetTons }: { data: TrajectoryPoint[]; budgetTons: number }) {
  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader>
        <CardTitle>Trajectory: Status Quo vs Optimized</CardTitle>
      </CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <ReferenceLine y={budgetTons} stroke="#ef4444" strokeDasharray="4 4" />
            <Area type="monotone" dataKey="statusQuo" stroke="#f59e0b" fill="#f59e0b33" />
            <Area type="monotone" dataKey="optimized" stroke="#10b981" fill="#10b98133" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
