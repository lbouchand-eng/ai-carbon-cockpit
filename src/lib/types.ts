export type CloudRegion =
  | "us-east-1"
  | "eu-west-1"
  | "eu-central-1"
  | "eu-north-1"
  | "ap-southeast-1"
  | "ca-central-1";

export type ModelId = "gpt-4o" | "llama-3-70b" | "mistral-7b";
export type AlertLevel = "normal" | "warning" | "critical";
export type BusinessUnit = "Customer Experience" | "Supply Chain" | "R&D" | "Corporate";
export type TimeRange = "month" | "year";

export interface InferenceLog {
  id: string;
  timestamp: string;
  useCaseId: string;
  useCaseName: string;
  modelId: ModelId;
  region: CloudRegion;
  gpuType: string;
  gpuUtilization: number;
  cpuUtilization: number;
  inferenceDurationMs: number;
  energyConsumedKwh: number;
  requestCount: number;
  tokenCount: number;
}

export interface RegionCarbonProfile {
  regionId: CloudRegion;
  regionLabel: string;
  carbonIntensity: number;
  electricityPricePerKwh: number;
  cloudCostMultiplier: number;
}

export interface ModelProfile {
  modelId: ModelId;
  modelLabel: string;
  relativeAccuracy: number;
  energyMultiplier: number;
  costPerMillionTokens: number;
  parametersBillions: number;
}

export interface AnnualCarbonBudget {
  totalBudgetTCo2e: number;
  consumedTCo2e: number;
  periodLabel: string;
}

export interface CarbonEfficiencyScore {
  inferencesPerKgCo2: number;
  grade: "A" | "B" | "C";
}

export interface DailyMetric {
  date: string;
  energyKwh: number;
  co2eKg: number;
  co2eTons: number;
  costUsd: number;
  requestCount: number;
}

export interface UseCaseMetrics {
  useCaseId: string;
  useCaseName: string;
  businessUnit: BusinessUnit;
  annualBudget: number;
  modelId: ModelId;
  region: CloudRegion;
  totalInferences: number;
  totalEnergyKwh: number;
  totalCo2eKg: number;
  totalCo2eTons: number;
  totalCostUsd: number;
  businessValueEur: number;
  roiEnvironmental: number;
  avgGpuUtilization: number;
  trend: number;
  alertLevel: AlertLevel;
  carbonEfficiency: CarbonEfficiencyScore;
  dailyBreakdown: DailyMetric[];
}

export interface RegionOptimizationResult {
  currentRegion: CloudRegion;
  suggestedRegion: CloudRegion;
  currentCo2eKg: number;
  projectedCo2eKg: number;
  co2eSavingsPercent: number;
  currentCostUsd: number;
  projectedCostUsd: number;
  costDeltaPercent: number;
}

export interface ModelOptimizationResult {
  currentModel: ModelId;
  suggestedModel: ModelId;
  accuracyDeltaPercent: number;
  co2eSavingsPercent: number;
  costSavingsPercent: number;
  currentCo2eKg: number;
  projectedCo2eKg: number;
  currentCostUsd: number;
  projectedCostUsd: number;
}

export interface CombinedOptimizationResult {
  region: RegionOptimizationResult;
  model: ModelOptimizationResult;
  totalProjectedAnnualSavingsUsd: number;
  totalProjectedCo2eReductionPercent: number;
}

export interface UseCaseDefinition {
  useCaseId: string;
  useCaseName: string;
  businessUnit: BusinessUnit;
  modelId: ModelId;
  region: CloudRegion;
  baseRequestsPerDay: number;
  gpuType: string;
  annualBudgetTCo2e: number;
}

export interface HourlyGridIntensity {
  region: CloudRegion;
  values: number[];
}

export interface TrajectoryPoint {
  month: string;
  statusQuo: number;
  optimized: number;
}
