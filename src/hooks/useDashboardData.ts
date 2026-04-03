"use client";

import { useMemo } from "react";
import { ANNUAL_BUDGET } from "@/lib/constants";
import { aggregateByBusinessUnit, computeComplianceRisk, computeProjectedAnnualSavings, getBudgetProgressTons } from "@/lib/carbonEngine";
import { generateMockUseCases } from "@/lib/mockData";
import { useTimeRange } from "@/hooks/useTimeRange";

export function useDashboardData() {
  const { timeRange } = useTimeRange();
  const base = useMemo(() => generateMockUseCases(), []);
  const useCases = base;

  const scopedUseCases = useMemo(() => {
    return useCases.map((useCase) => {
      const breakdown = timeRange === "month" ? useCase.dailyBreakdown.slice(-30) : useCase.dailyBreakdown;
      const totalInferences = breakdown.reduce((acc, item) => acc + item.requestCount, 0);
      const totalEnergyKwh = breakdown.reduce((acc, item) => acc + item.energyKwh, 0);
      const totalCo2eKg = breakdown.reduce((acc, item) => acc + item.co2eKg, 0);
      const totalCo2eTons = totalCo2eKg / 1000;
      const totalCostUsd = breakdown.reduce((acc, item) => acc + item.costUsd, 0);
      const scale = useCase.dailyBreakdown.length === 0 ? 0 : breakdown.length / useCase.dailyBreakdown.length;
      const businessValueEur = useCase.businessValueEur * scale;
      return {
        ...useCase,
        dailyBreakdown: breakdown,
        totalInferences,
        totalEnergyKwh,
        totalCo2eKg,
        totalCo2eTons,
        totalCostUsd,
        businessValueEur,
        roiEnvironmental: businessValueEur / Math.max(totalCo2eTons, 0.001),
      };
    });
  }, [timeRange, useCases]);

  const totals = useMemo(() => {
    const totalCo2eKg = scopedUseCases.reduce((a, u) => a + u.totalCo2eKg, 0);
    const totalCo2eTons = totalCo2eKg / 1000;
    const totalEnergyKwh = scopedUseCases.reduce((a, u) => a + u.totalEnergyKwh, 0);
    const totalCostUsd = scopedUseCases.reduce((a, u) => a + u.totalCostUsd, 0);
    const totalBusinessValueEur = scopedUseCases.reduce((a, u) => a + u.businessValueEur, 0);
    const projectedAnnualSavingsUsd = computeProjectedAnnualSavings(scopedUseCases);
    const budget = getBudgetProgressTons(ANNUAL_BUDGET.consumedTCo2e + totalCo2eTons, ANNUAL_BUDGET.totalBudgetTCo2e);
    const complianceRisk = computeComplianceRisk(ANNUAL_BUDGET.consumedTCo2e + totalCo2eTons, ANNUAL_BUDGET.totalBudgetTCo2e, 4);
    return { totalCo2eKg, totalCo2eTons, totalEnergyKwh, totalCostUsd, totalBusinessValueEur, projectedAnnualSavingsUsd, budget, complianceRisk };
  }, [scopedUseCases]);

  const byBusinessUnit = useMemo(() => aggregateByBusinessUnit(scopedUseCases), [scopedUseCases]);

  return { useCases: scopedUseCases, totals, annualBudget: ANNUAL_BUDGET, timeRange, byBusinessUnit };
}
