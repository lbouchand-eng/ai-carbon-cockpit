"use client";

import { AlertBanner } from "@/components/dashboard/AlertBanner";
import { BusinessUnitTreeMap } from "@/components/dashboard/BusinessUnitTreeMap";
import { ComplianceRiskCard } from "@/components/dashboard/ComplianceRiskCard";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { TrajectoryChart } from "@/components/dashboard/TrajectoryChart";
import { UseCaseTable } from "@/components/dashboard/UseCaseTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDashboardData } from "@/hooks/useDashboardData";
import { generateTrajectoryData } from "@/lib/mockData";

export default function Home() {
  const { useCases, totals, annualBudget } = useDashboardData();
  const trajectory = generateTrajectoryData(useCases);

  return (
    <Tabs defaultValue="executive" className="space-y-4">
      <TabsList className="bg-slate-900/80">
        <TabsTrigger value="executive">Executive / CSRD</TabsTrigger>
        <TabsTrigger value="operations">Operations</TabsTrigger>
      </TabsList>
      <TabsContent value="executive" className="space-y-4">
        <AlertBanner
          percent={totals.budget.percent}
          consumedTons={annualBudget.consumedTCo2e + totals.totalCo2eTons}
          budgetTons={annualBudget.totalBudgetTCo2e}
        />
        <KpiCards
          totalCo2eTons={totals.totalCo2eTons}
          totalEnergyKwh={totals.totalEnergyKwh}
          totalCostUsd={totals.totalCostUsd}
          totalBusinessValueEur={totals.totalBusinessValueEur}
          projectedAnnualSavingsUsd={totals.projectedAnnualSavingsUsd}
          activeUseCases={useCases.length}
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <BusinessUnitTreeMap useCases={useCases} />
          <ComplianceRiskCard
            risk={totals.complianceRisk}
            percent={totals.budget.percent}
            consumedTons={annualBudget.consumedTCo2e + totals.totalCo2eTons}
            budgetTons={annualBudget.totalBudgetTCo2e}
          />
        </div>
        <TrajectoryChart data={trajectory} budgetTons={annualBudget.totalBudgetTCo2e} />
      </TabsContent>
      <TabsContent value="operations" className="space-y-4">
        <UseCaseTable data={useCases} />
      </TabsContent>
    </Tabs>
  );
}
