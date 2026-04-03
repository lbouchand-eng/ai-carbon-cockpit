import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RegionOptimizationResult } from "@/lib/types";

export function RegionComparisonCard({ result }: { result: RegionOptimizationResult }) {
  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader><CardTitle>Region Optimization</CardTitle></CardHeader>
      <CardContent className="space-y-1 text-sm">
        <p className="font-mono">CO2e: {(result.currentCo2eKg / 1000).toFixed(1)} {"->"} {(result.projectedCo2eKg / 1000).toFixed(1)} t</p>
        <p className="font-mono">Carbon delta: {result.co2eSavingsPercent.toFixed(1)}%</p>
        <p className="font-mono">Cost delta: {result.costDeltaPercent.toFixed(1)}%</p>
      </CardContent>
    </Card>
  );
}
