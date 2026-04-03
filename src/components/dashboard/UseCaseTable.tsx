"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MODEL_PROFILES, REGION_PROFILES } from "@/lib/constants";
import { UseCaseMetrics } from "@/lib/types";
import { formatCompact, formatCurrency, formatEuro } from "@/lib/utils";

interface Props {
  data: UseCaseMetrics[];
}

export function UseCaseTable({ data }: Props) {
  const sorted = [...data].sort((a, b) => b.carbonEfficiency.inferencesPerKgCo2 - a.carbonEfficiency.inferencesPerKgCo2);
  return (
    <div className="rounded-md border border-slate-700 bg-slate-900/60 p-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Use Case</TableHead>
            <TableHead>BU</TableHead>
            <TableHead>Model</TableHead>
            <TableHead>Region</TableHead>
            <TableHead className="text-right">CO2e</TableHead>
            <TableHead className="text-right">Energy</TableHead>
            <TableHead className="text-right">Cost</TableHead>
            <TableHead className="text-right">Business Value</TableHead>
            <TableHead>Efficiency</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((u) => (
            <TableRow key={u.useCaseId} className="hover:bg-slate-800/60">
              <TableCell><Link href={`/use-case/${u.useCaseId}`} className="text-emerald-300 hover:underline">{u.useCaseName}</Link></TableCell>
              <TableCell>{u.businessUnit}</TableCell>
              <TableCell>{MODEL_PROFILES[u.modelId].modelLabel}</TableCell>
              <TableCell>{REGION_PROFILES[u.region].regionLabel}</TableCell>
              <TableCell className="text-right font-mono">{formatCompact(u.totalCo2eTons)} t</TableCell>
              <TableCell className="text-right font-mono">{formatCompact(u.totalEnergyKwh)} kWh</TableCell>
              <TableCell className="text-right font-mono">{formatCurrency(u.totalCostUsd)}</TableCell>
              <TableCell className="text-right font-mono">{formatEuro(u.businessValueEur)}</TableCell>
              <TableCell>
                <Badge className={u.carbonEfficiency.grade === "A" ? "bg-emerald-600" : u.carbonEfficiency.grade === "B" ? "bg-amber-500" : "bg-red-600"}>
                  {u.carbonEfficiency.grade} - {formatCompact(u.carbonEfficiency.inferencesPerKgCo2)} inf/kg
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant={u.alertLevel === "critical" ? "destructive" : "secondary"}>{u.alertLevel}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
