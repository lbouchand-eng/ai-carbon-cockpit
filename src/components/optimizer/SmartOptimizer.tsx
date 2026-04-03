"use client";

import { useState } from "react";
import { MODEL_PROFILES, REGION_PROFILES } from "@/lib/constants";
import { computeCarbonAwareScheduling } from "@/lib/carbonEngine";
import { useOptimizer } from "@/hooks/useOptimizer";
import { CloudRegion, ModelId, UseCaseMetrics } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RegionComparisonCard } from "@/components/optimizer/RegionComparisonCard";
import { ModelSwitchCard } from "@/components/optimizer/ModelSwitchCard";
import { CarbonAwareScheduleCard } from "@/components/optimizer/CarbonAwareScheduleCard";

export function SmartOptimizer({ useCase }: { useCase: UseCaseMetrics }) {
  const [region, setRegion] = useState<CloudRegion>("eu-central-1");
  const [model, setModel] = useState<ModelId>("llama-3-70b");
  const result = useOptimizer(useCase, region, model);
  const schedule = computeCarbonAwareScheduling(useCase.region, new Date().getHours());

  return (
    <Card className="border-slate-700 bg-slate-900/50">
      <CardHeader><CardTitle>Smart Optimizer</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <Select value={region} onValueChange={(v) => v && setRegion(v as CloudRegion)}>
            <SelectTrigger><SelectValue placeholder="Target region" /></SelectTrigger>
            <SelectContent>
              {Object.values(REGION_PROFILES).map((r) => <SelectItem key={r.regionId} value={r.regionId}>{r.regionLabel}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={model} onValueChange={(v) => v && setModel(v as ModelId)}>
            <SelectTrigger><SelectValue placeholder="Target model" /></SelectTrigger>
            <SelectContent>
              {Object.values(MODEL_PROFILES).map((m) => <SelectItem key={m.modelId} value={m.modelId}>{m.modelLabel}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <RegionComparisonCard result={result.region} />
          <ModelSwitchCard result={result.model} />
        </div>
        <p className="font-mono text-sm text-emerald-300">
          Combined impact: {result.totalProjectedCo2eReductionPercent.toFixed(1)}% CO2e reduction | {result.totalProjectedAnnualSavingsUsd.toFixed(0)} USD annual savings
        </p>
        <CarbonAwareScheduleCard
          hourlySeries={schedule.hourlySeries}
          bestWindowStartHour={schedule.bestWindowStartHour}
          bestWindowEndHour={schedule.bestWindowEndHour}
          potentialReductionPercent={schedule.potentialReductionPercent}
        />
      </CardContent>
    </Card>
  );
}
