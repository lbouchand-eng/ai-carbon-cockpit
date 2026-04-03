import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress, ProgressLabel } from "@/components/ui/progress";

interface Props {
  percent: number;
  consumedTons: number;
  budgetTons: number;
}

export function AlertBanner({ percent, consumedTons, budgetTons }: Props) {
  const color = percent > 85 ? "bg-red-500" : percent > 60 ? "bg-amber-500" : "bg-emerald-500";
  return (
    <Alert className="border-slate-700 bg-slate-800/70">
      <AlertTriangle className="text-amber-400" />
      <AlertTitle>Annual AI Carbon Budget</AlertTitle>
      <AlertDescription className="space-y-2">
        <p className="font-mono text-slate-200">
          {consumedTons.toFixed(1)}t of {budgetTons.toFixed(0)}t CO2e yearly quota used ({percent.toFixed(0)}%)
        </p>
        <Progress value={Math.min(100, percent)} className="w-full">
          <ProgressLabel className="text-xs text-slate-400">Budget Consumption</ProgressLabel>
          <span className="ml-auto tabular-nums font-mono text-xs text-slate-300">
            {`${Math.round(Math.min(100, percent))}%`}
          </span>
          <div className="w-full rounded-full bg-slate-700">
            <div className={`h-2 rounded-full ${color}`} style={{ width: `${Math.min(100, percent)}%` }} />
          </div>
        </Progress>
        {percent > 85 ? <p className="text-red-400">CRITICAL: Budget breach projected before year-end.</p> : null}
      </AlertDescription>
    </Alert>
  );
}
