import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ModelOptimizationResult } from "@/lib/types";

export function ModelSwitchCard({ result }: { result: ModelOptimizationResult }) {
  return (
    <Card className="border-slate-700 bg-slate-800/50">
      <CardHeader><CardTitle>Model Trade-off</CardTitle></CardHeader>
      <CardContent className="font-mono text-sm">
        <p>Estimated Accuracy {result.accuracyDeltaPercent >= 0 ? "+" : ""}{result.accuracyDeltaPercent.toFixed(1)}%</p>
        <p className="text-emerald-400">Carbon {result.co2eSavingsPercent.toFixed(1)}%</p>
        <p className="text-emerald-400">Cost {result.costSavingsPercent.toFixed(1)}%</p>
      </CardContent>
    </Card>
  );
}
