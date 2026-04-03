import { AlertTriangle, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function ComplianceRiskCard({
  risk,
  percent,
  consumedTons,
  budgetTons,
}: {
  risk: "low" | "medium" | "high" | "critical";
  percent: number;
  consumedTons: number;
  budgetTons: number;
}) {
  const isCritical = risk === "critical";
  const tone = risk === "critical" ? "text-red-400" : risk === "high" ? "text-amber-400" : risk === "medium" ? "text-yellow-300" : "text-emerald-400";
  return (
    <Card className={`border-slate-700 bg-slate-800/50 ${isCritical ? "border-red-500/60 animate-pulse-glow" : ""}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className={tone} />
          {isCritical ? <ShieldAlert className={tone} /> : null}
          CSRD Compliance Risk
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className={`font-mono uppercase ${tone} ${isCritical ? "text-xl font-bold animate-pulse" : "text-sm"}`}>{risk}</p>
        <Progress value={Math.min(100, percent)} className="w-full" />
        <p className="font-mono text-xs text-slate-300">
          {consumedTons.toFixed(1)} / {budgetTons.toFixed(0)} tCO2e consumed
        </p>
        <p className="text-xs text-slate-400">CSRD / ESRS E1 readiness indicator for annual AI emissions envelope.</p>
      </CardContent>
    </Card>
  );
}
