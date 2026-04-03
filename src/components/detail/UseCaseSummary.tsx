import { MODEL_PROFILES, REGION_PROFILES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UseCaseMetrics } from "@/lib/types";
import { formatCompact, formatCurrency, formatEuro } from "@/lib/utils";

export function UseCaseSummary({ useCase }: { useCase: UseCaseMetrics }) {
  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          {useCase.useCaseName}
          <Badge variant="outline">{useCase.businessUnit}</Badge>
          <Badge variant="outline">{MODEL_PROFILES[useCase.modelId].modelLabel}</Badge>
          <Badge variant="outline">{REGION_PROFILES[useCase.region].regionLabel}</Badge>
          <Badge className={useCase.carbonEfficiency.grade === "A" ? "bg-emerald-600" : useCase.carbonEfficiency.grade === "B" ? "bg-amber-500" : "bg-red-600"}>
            Efficiency {useCase.carbonEfficiency.grade}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-3">
        <p className="font-mono text-slate-200">CO2e: {formatCompact(useCase.totalCo2eTons)} tCO2e</p>
        <p className="font-mono text-slate-200">Energy: {formatCompact(useCase.totalEnergyKwh)} kWh</p>
        <p className="font-mono text-slate-200">Cost: {formatCurrency(useCase.totalCostUsd)}</p>
        <p className="font-mono text-slate-200">Business Value: {formatEuro(useCase.businessValueEur)}</p>
        <p className="font-mono text-slate-200">ROI Env: {formatEuro(useCase.roiEnvironmental)}/tCO2e</p>
      </CardContent>
    </Card>
  );
}
