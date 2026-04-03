import { HOURLY_GRID_INTENSITY, MODEL_PROFILES, REGION_PROFILES, GPU_TDP_WATTS } from "@/lib/constants";
import {
  AlertLevel,
  BusinessUnit,
  CarbonEfficiencyScore,
  CloudRegion,
  CombinedOptimizationResult,
  ModelId,
  ModelOptimizationResult,
  RegionOptimizationResult,
  UseCaseMetrics,
} from "@/lib/types";

export function computeCo2e(energyKwh: number, regionId: CloudRegion): number {
  const intensity = REGION_PROFILES[regionId].carbonIntensity;
  return (energyKwh * intensity) / 1000;
}

export function computeEnergy(gpuUtil: number, cpuUtil: number, durationMs: number, gpuType: string): number {
  const gpuWatt = GPU_TDP_WATTS[gpuType] ?? 150;
  const cpuWatt = 65;
  const gpuPower = gpuWatt * (gpuUtil / 100);
  const cpuPower = cpuWatt * (cpuUtil / 100);
  const hours = durationMs / 1000 / 3600;
  return ((gpuPower + cpuPower) / 1000) * hours;
}

export function computeCost(energyKwh: number, regionId: CloudRegion, modelId: ModelId, tokenCount: number): number {
  const region = REGION_PROFILES[regionId];
  const model = MODEL_PROFILES[modelId];
  const infra = energyKwh * region.electricityPricePerKwh * region.cloudCostMultiplier;
  const modelCost = (tokenCount / 1_000_000) * model.costPerMillionTokens;
  return infra + modelCost;
}

export function simulateRegionSwitch(metrics: UseCaseMetrics, targetRegion: CloudRegion): RegionOptimizationResult {
  const projectedCo2e = computeCo2e(metrics.totalEnergyKwh, targetRegion);
  const projectedCost =
    metrics.totalEnergyKwh * REGION_PROFILES[targetRegion].electricityPricePerKwh * REGION_PROFILES[targetRegion].cloudCostMultiplier +
    (metrics.totalCostUsd - metrics.totalEnergyKwh * REGION_PROFILES[metrics.region].electricityPricePerKwh);

  return {
    currentRegion: metrics.region,
    suggestedRegion: targetRegion,
    currentCo2eKg: metrics.totalCo2eKg,
    projectedCo2eKg: projectedCo2e,
    co2eSavingsPercent: ((metrics.totalCo2eKg - projectedCo2e) / metrics.totalCo2eKg) * 100,
    currentCostUsd: metrics.totalCostUsd,
    projectedCostUsd: projectedCost,
    costDeltaPercent: ((projectedCost - metrics.totalCostUsd) / metrics.totalCostUsd) * 100,
  };
}

export function simulateModelSwitch(metrics: UseCaseMetrics, targetModel: ModelId): ModelOptimizationResult {
  const current = MODEL_PROFILES[metrics.modelId];
  const target = MODEL_PROFILES[targetModel];
  const projectedEnergy = metrics.totalEnergyKwh * target.energyMultiplier;
  const projectedCo2e = computeCo2e(projectedEnergy, metrics.region);
  const projectedCost = metrics.totalCostUsd * (target.costPerMillionTokens / current.costPerMillionTokens);

  return {
    currentModel: metrics.modelId,
    suggestedModel: targetModel,
    accuracyDeltaPercent: (target.relativeAccuracy - current.relativeAccuracy) * 100,
    co2eSavingsPercent: ((projectedCo2e - metrics.totalCo2eKg) / metrics.totalCo2eKg) * 100,
    costSavingsPercent: ((projectedCost - metrics.totalCostUsd) / metrics.totalCostUsd) * 100,
    currentCo2eKg: metrics.totalCo2eKg,
    projectedCo2eKg: projectedCo2e,
    currentCostUsd: metrics.totalCostUsd,
    projectedCostUsd: projectedCost,
  };
}

export function computeCombinedOptimization(
  metrics: UseCaseMetrics,
  targetRegion: CloudRegion,
  targetModel: ModelId
): CombinedOptimizationResult {
  const region = simulateRegionSwitch(metrics, targetRegion);
  const model = simulateModelSwitch(metrics, targetModel);
  const annualSavings = (metrics.totalCostUsd - (region.projectedCostUsd + model.projectedCostUsd) / 2) * 12;
  const co2eReduction = ((metrics.totalCo2eKg - (region.projectedCo2eKg + model.projectedCo2eKg) / 2) / metrics.totalCo2eKg) * 100;

  return {
    region,
    model,
    totalProjectedAnnualSavingsUsd: Math.max(0, annualSavings),
    totalProjectedCo2eReductionPercent: co2eReduction,
  };
}

export function computeProjectedAnnualSavings(allUseCases: UseCaseMetrics[]): number {
  return allUseCases.reduce((acc, useCase) => {
    const bestRegion = Object.values(REGION_PROFILES).reduce((best, r) => (r.carbonIntensity < best.carbonIntensity ? r : best));
    const bestModel = Object.values(MODEL_PROFILES).reduce((best, m) => (m.energyMultiplier < best.energyMultiplier ? m : best));
    const combo = computeCombinedOptimization(useCase, bestRegion.regionId, bestModel.modelId);
    return acc + combo.totalProjectedAnnualSavingsUsd;
  }, 0);
}

export function computeCarbonEfficiency(totalInferences: number, totalCo2eKg: number): CarbonEfficiencyScore {
  const inferencesPerKgCo2 = totalCo2eKg === 0 ? 0 : totalInferences / totalCo2eKg;
  const grade = inferencesPerKgCo2 >= 10000 ? "A" : inferencesPerKgCo2 >= 3000 ? "B" : "C";
  return { inferencesPerKgCo2, grade };
}

export function getBudgetProgress(consumedKg: number, budgetKg: number): { percent: number; status: "on-track" | "warning" | "critical" } {
  const percent = (consumedKg / budgetKg) * 100;
  if (percent > 85) return { percent, status: "critical" };
  if (percent > 60) return { percent, status: "warning" };
  return { percent, status: "on-track" };
}

export function getAlertLevel(co2eKg: number, thresholdKg: number): AlertLevel {
  if (co2eKg > thresholdKg) return "critical";
  if (co2eKg > thresholdKg * 0.75) return "warning";
  return "normal";
}

export function getBudgetProgressTons(consumedTons: number, budgetTons: number): { percent: number; status: "on-track" | "warning" | "critical" } {
  const percent = (consumedTons / Math.max(1, budgetTons)) * 100;
  if (percent > 85) return { percent, status: "critical" };
  if (percent > 60) return { percent, status: "warning" };
  return { percent, status: "on-track" };
}

export function getAlertLevelTons(co2eTons: number, thresholdTons: number): AlertLevel {
  if (co2eTons > thresholdTons) return "critical";
  if (co2eTons > thresholdTons * 0.75) return "warning";
  return "normal";
}

export function computeComplianceRisk(consumedTCo2e: number, budgetTCo2e: number, monthElapsed: number): "low" | "medium" | "high" | "critical" {
  const expected = (budgetTCo2e * monthElapsed) / 12;
  const ratio = consumedTCo2e / Math.max(expected, 1);
  if (ratio >= 1.2) return "critical";
  if (ratio >= 1.05) return "high";
  if (ratio >= 0.9) return "medium";
  return "low";
}

export function computeCarbonAwareScheduling(region: CloudRegion, currentHour: number) {
  const profile = HOURLY_GRID_INTENSITY.find((item) => item.region === region);
  if (!profile) {
    return {
      bestWindowStartHour: 0,
      bestWindowEndHour: 4,
      currentIntensity: 0,
      optimizedIntensity: 0,
      potentialReductionPercent: 0,
      hourlySeries: [],
    };
  }

  const window = 4;
  let bestStart = 0;
  let bestAvg = Number.POSITIVE_INFINITY;
  for (let i = 0; i < 24; i += 1) {
    let sum = 0;
    for (let offset = 0; offset < window; offset += 1) {
      sum += profile.values[(i + offset) % 24];
    }
    const avg = sum / window;
    if (avg < bestAvg) {
      bestAvg = avg;
      bestStart = i;
    }
  }

  const currentIntensity = profile.values[((currentHour % 24) + 24) % 24];
  const potentialReductionPercent = ((currentIntensity - bestAvg) / Math.max(currentIntensity, 1)) * 100;
  return {
    bestWindowStartHour: bestStart,
    bestWindowEndHour: (bestStart + window) % 24,
    currentIntensity,
    optimizedIntensity: bestAvg,
    potentialReductionPercent: Math.max(0, potentialReductionPercent),
    hourlySeries: profile.values.map((value, hour) => ({ hour, intensity: value })),
  };
}

export function aggregateByBusinessUnit(useCases: UseCaseMetrics[]) {
  const aggregate = new Map<BusinessUnit, { totalCo2eTons: number; totalCostUsd: number; totalBusinessValueEur: number; useCaseCount: number }>();
  for (const useCase of useCases) {
    const current = aggregate.get(useCase.businessUnit) ?? { totalCo2eTons: 0, totalCostUsd: 0, totalBusinessValueEur: 0, useCaseCount: 0 };
    current.totalCo2eTons += useCase.totalCo2eTons;
    current.totalCostUsd += useCase.totalCostUsd;
    current.totalBusinessValueEur += useCase.businessValueEur;
    current.useCaseCount += 1;
    aggregate.set(useCase.businessUnit, current);
  }
  return aggregate;
}
