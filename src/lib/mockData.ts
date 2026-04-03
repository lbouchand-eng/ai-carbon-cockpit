import { addDays, formatISO, subDays } from "date-fns";
import { USE_CASES } from "@/lib/constants";
import { computeCo2e, computeCost, computeEnergy } from "@/lib/carbonEngine";
import { DailyMetric, TrajectoryPoint, UseCaseMetrics } from "@/lib/types";
import { computeCarbonEfficiency, getAlertLevelTons } from "@/lib/carbonEngine";

function createSeededRandom(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomFactor(rng: () => number, min: number, max: number) {
  return rng() * (max - min) + min;
}

function generateDailyBreakdown(days = 30, baseRequests = 10000, region = "us-east-1", model = "gpt-4o", gpuType = "T4"): DailyMetric[] {
  const rng = createSeededRandom(`${days}-${baseRequests}-${region}-${model}-${gpuType}`);
  const anchor = new Date(Date.UTC(2026, 0, 1));
  const start = subDays(anchor, days - 1);
  return Array.from({ length: days }, (_, i) => {
    const date = addDays(start, i);
    const isWeekend = [0, 6].includes(date.getUTCDay());
    const traffic = baseRequests * (isWeekend ? 0.75 : 1.15) * (1 + i / (days * 50)) * randomFactor(rng, 0.9, 1.1);
    const gpuUtil = randomFactor(rng, 55, 95);
    const cpuUtil = randomFactor(rng, 25, 75);
    const duration = randomFactor(rng, 60, 220) * traffic;
    const energyKwh = computeEnergy(gpuUtil, cpuUtil, duration, gpuType);
    const co2eKg = computeCo2e(energyKwh, region as never);
    const costUsd = computeCost(energyKwh, region as never, model as never, traffic * 180);
    return {
      date: formatISO(date, { representation: "date" }),
      energyKwh,
      co2eKg,
      co2eTons: co2eKg / 1000,
      costUsd,
      requestCount: Math.round(traffic),
    };
  });
}

export function generateMockUseCases(): UseCaseMetrics[] {
  return USE_CASES.map((u) => {
    const dailyBreakdown = generateDailyBreakdown(365, u.baseRequestsPerDay, u.region, u.modelId, u.gpuType);
    const prev = dailyBreakdown.slice(0, 182);
    const current = dailyBreakdown.slice(182);
    const totalInferences = dailyBreakdown.reduce((a, d) => a + d.requestCount, 0);
    const totalEnergyKwh = dailyBreakdown.reduce((a, d) => a + d.energyKwh, 0);
    let totalCo2eKg = dailyBreakdown.reduce((a, d) => a + d.co2eKg, 0);
    let totalCo2eTons = totalCo2eKg / 1000;
    const totalCostUsd = dailyBreakdown.reduce((a, d) => a + d.costUsd, 0);
    const rng = createSeededRandom(`value-${u.useCaseId}`);
    const valuePerInference = randomFactor(rng, 0.05, 0.6);
    const businessValueEur = totalInferences * valuePerInference;
    const roiEnvironmental = businessValueEur / Math.max(totalCo2eTons, 0.001);
    const trend =
      ((current.reduce((a, d) => a + d.co2eKg, 0) - prev.reduce((a, d) => a + d.co2eKg, 0)) /
        Math.max(prev.reduce((a, d) => a + d.co2eKg, 0), 1)) *
      100;

    if (u.useCaseId === "cx-chatbot" || u.useCaseId === "cx-reco") {
      totalCo2eTons = u.annualBudgetTCo2e * 1.15;
      totalCo2eKg = totalCo2eTons * 1000;
    }

    return {
      useCaseId: u.useCaseId,
      useCaseName: u.useCaseName,
      businessUnit: u.businessUnit,
      annualBudget: u.annualBudgetTCo2e,
      modelId: u.modelId,
      region: u.region,
      totalInferences,
      totalEnergyKwh,
      totalCo2eKg,
      totalCo2eTons,
      totalCostUsd,
      businessValueEur,
      roiEnvironmental,
      avgGpuUtilization: 72,
      trend,
      alertLevel: getAlertLevelTons(totalCo2eTons, u.annualBudgetTCo2e),
      carbonEfficiency: computeCarbonEfficiency(totalInferences, totalCo2eKg),
      dailyBreakdown,
    };
  });
}

export function generateTrajectoryData(useCases: UseCaseMetrics[]): TrajectoryPoint[] {
  const annualTons = useCases.reduce((acc, item) => acc + item.totalCo2eTons, 0);
  const monthlyBaseline = annualTons / 12;
  const statusRng = createSeededRandom("trajectory-status-2026");
  const optimizedRng = createSeededRandom("trajectory-optimized-2026");
  return Array.from({ length: 12 }, (_, idx) => {
    const month = new Date(Date.UTC(2026, idx, 1)).toLocaleString("en-US", { month: "short" });
    const seasonality = 1 + 0.03 * Math.sin(((idx + 1) / 12) * Math.PI * 2);
    const variance = 1 + (statusRng() * 0.1 - 0.05);
    const drift = 1 + idx * 0.03;
    const statusQuo = monthlyBaseline * (idx + 1) * seasonality * variance * drift;
    const learningGain = 0.01 + 0.21 * Math.log1p(idx + 1) / Math.log(13);
    const optimizedVariance = 1 + (optimizedRng() * 0.04 - 0.02);
    const optimized = statusQuo * (1 - learningGain) * optimizedVariance;
    return {
      month,
      statusQuo,
      optimized: Math.max(0, optimized),
    };
  });
}
