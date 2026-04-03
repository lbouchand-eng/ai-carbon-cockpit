import { Banknote, Gauge, Leaf, Server, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCompact, formatCurrency, formatEuro } from "@/lib/utils";

interface Props {
  totalCo2eTons: number;
  totalEnergyKwh: number;
  totalCostUsd: number;
  totalBusinessValueEur: number;
  projectedAnnualSavingsUsd: number;
  activeUseCases: number;
}

export function KpiCards(props: Props) {
  const items = [
    { title: "Total CO2e", value: `${formatCompact(props.totalCo2eTons)} tCO2e`, icon: Leaf },
    { title: "Total Energy", value: `${formatCompact(props.totalEnergyKwh)} kWh`, icon: Zap },
    { title: "Cloud Cost", value: formatCurrency(props.totalCostUsd), icon: Banknote },
    { title: "Business Value", value: formatEuro(props.totalBusinessValueEur), icon: Gauge },
    { title: "Projected Annual Savings", value: formatCurrency(props.projectedAnnualSavingsUsd), icon: Gauge },
    { title: "Active Use Cases", value: `${props.activeUseCases}`, icon: Server },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
      {items.map((item) => (
        <Card key={item.title} className="border-slate-700 bg-slate-800/50">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm text-slate-200">
              {item.title}
              <item.icon className="size-4 text-emerald-400" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-2xl font-semibold text-emerald-300">{item.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
