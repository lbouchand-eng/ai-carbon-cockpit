import { AnnualCarbonBudget, HourlyGridIntensity, ModelProfile, RegionCarbonProfile, UseCaseDefinition } from "@/lib/types";

export const REGION_PROFILES: Record<string, RegionCarbonProfile> = {
  "us-east-1": {
    regionId: "us-east-1",
    regionLabel: "US East (Virginia)",
    carbonIntensity: 379,
    electricityPricePerKwh: 0.13,
    cloudCostMultiplier: 1,
  },
  "eu-west-1": {
    regionId: "eu-west-1",
    regionLabel: "EU West (Ireland)",
    carbonIntensity: 295,
    electricityPricePerKwh: 0.24,
    cloudCostMultiplier: 1.07,
  },
  "eu-central-1": {
    regionId: "eu-central-1",
    regionLabel: "France Central",
    carbonIntensity: 56,
    electricityPricePerKwh: 0.21,
    cloudCostMultiplier: 1.03,
  },
  "eu-north-1": {
    regionId: "eu-north-1",
    regionLabel: "EU North (Sweden)",
    carbonIntensity: 8,
    electricityPricePerKwh: 0.18,
    cloudCostMultiplier: 1.05,
  },
  "ap-southeast-1": {
    regionId: "ap-southeast-1",
    regionLabel: "AP Southeast (Singapore)",
    carbonIntensity: 408,
    electricityPricePerKwh: 0.27,
    cloudCostMultiplier: 1.1,
  },
  "ca-central-1": {
    regionId: "ca-central-1",
    regionLabel: "CA Central",
    carbonIntensity: 120,
    electricityPricePerKwh: 0.14,
    cloudCostMultiplier: 0.98,
  },
};

export const MODEL_PROFILES: Record<string, ModelProfile> = {
  "gpt-4o": {
    modelId: "gpt-4o",
    modelLabel: "GPT-4o",
    relativeAccuracy: 1,
    energyMultiplier: 1,
    costPerMillionTokens: 2.5,
    parametersBillions: 200,
  },
  "llama-3-70b": {
    modelId: "llama-3-70b",
    modelLabel: "Llama 3 70B",
    relativeAccuracy: 0.98,
    energyMultiplier: 0.55,
    costPerMillionTokens: 0.8,
    parametersBillions: 70,
  },
  "mistral-7b": {
    modelId: "mistral-7b",
    modelLabel: "Mistral 7B",
    relativeAccuracy: 0.93,
    energyMultiplier: 0.15,
    costPerMillionTokens: 0.2,
    parametersBillions: 7,
  },
};

export const GPU_TDP_WATTS: Record<string, number> = {
  A100: 400,
  T4: 70,
  L4: 72,
  H100: 700,
};

export const ANNUAL_BUDGET: AnnualCarbonBudget = {
  totalBudgetTCo2e: 500,
  consumedTCo2e: 375,
  periodLabel: "FY 2026",
};

export const USE_CASES: UseCaseDefinition[] = [
  { useCaseId: "cx-chatbot", useCaseName: "Customer Chatbot", businessUnit: "Customer Experience", modelId: "gpt-4o", region: "us-east-1", baseRequestsPerDay: 260000, gpuType: "A100", annualBudgetTCo2e: 22 },
  { useCaseId: "cx-reco", useCaseName: "Product Recommendation", businessUnit: "Customer Experience", modelId: "mistral-7b", region: "ap-southeast-1", baseRequestsPerDay: 480000, gpuType: "T4", annualBudgetTCo2e: 18 },
  { useCaseId: "cx-sentiment", useCaseName: "Sentiment Analysis", businessUnit: "Customer Experience", modelId: "mistral-7b", region: "ca-central-1", baseRequestsPerDay: 220000, gpuType: "T4", annualBudgetTCo2e: 14 },
  { useCaseId: "cx-nps", useCaseName: "NPS Prediction", businessUnit: "Customer Experience", modelId: "llama-3-70b", region: "eu-west-1", baseRequestsPerDay: 120000, gpuType: "L4", annualBudgetTCo2e: 16 },
  { useCaseId: "cx-voice", useCaseName: "Voice to Text QA", businessUnit: "Customer Experience", modelId: "gpt-4o", region: "us-east-1", baseRequestsPerDay: 90000, gpuType: "A100", annualBudgetTCo2e: 20 },
  { useCaseId: "cx-personalization", useCaseName: "Real-time Personalization", businessUnit: "Customer Experience", modelId: "llama-3-70b", region: "eu-central-1", baseRequestsPerDay: 260000, gpuType: "L4", annualBudgetTCo2e: 17 },
  { useCaseId: "cx-churn", useCaseName: "Churn Prediction", businessUnit: "Customer Experience", modelId: "mistral-7b", region: "eu-north-1", baseRequestsPerDay: 140000, gpuType: "T4", annualBudgetTCo2e: 12 },
  { useCaseId: "cx-visual", useCaseName: "Visual Search", businessUnit: "Customer Experience", modelId: "gpt-4o", region: "ap-southeast-1", baseRequestsPerDay: 85000, gpuType: "H100", annualBudgetTCo2e: 24 },

  { useCaseId: "sc-demand", useCaseName: "Demand Forecasting", businessUnit: "Supply Chain", modelId: "llama-3-70b", region: "eu-central-1", baseRequestsPerDay: 150000, gpuType: "L4", annualBudgetTCo2e: 19 },
  { useCaseId: "sc-routing", useCaseName: "Route Optimization", businessUnit: "Supply Chain", modelId: "mistral-7b", region: "eu-west-1", baseRequestsPerDay: 210000, gpuType: "T4", annualBudgetTCo2e: 13 },
  { useCaseId: "sc-inventory", useCaseName: "Inventory Anomaly Detection", businessUnit: "Supply Chain", modelId: "mistral-7b", region: "ca-central-1", baseRequestsPerDay: 160000, gpuType: "T4", annualBudgetTCo2e: 12 },
  { useCaseId: "sc-supplier", useCaseName: "Supplier Risk Scoring", businessUnit: "Supply Chain", modelId: "llama-3-70b", region: "eu-north-1", baseRequestsPerDay: 90000, gpuType: "L4", annualBudgetTCo2e: 15 },
  { useCaseId: "sc-quality", useCaseName: "Quality Inspection Vision", businessUnit: "Supply Chain", modelId: "gpt-4o", region: "us-east-1", baseRequestsPerDay: 70000, gpuType: "H100", annualBudgetTCo2e: 21 },
  { useCaseId: "sc-warehouse", useCaseName: "Warehouse Robotics Planning", businessUnit: "Supply Chain", modelId: "llama-3-70b", region: "eu-central-1", baseRequestsPerDay: 65000, gpuType: "A100", annualBudgetTCo2e: 18 },
  { useCaseId: "sc-eta", useCaseName: "ETA Prediction", businessUnit: "Supply Chain", modelId: "mistral-7b", region: "us-east-1", baseRequestsPerDay: 240000, gpuType: "T4", annualBudgetTCo2e: 11 },

  { useCaseId: "rd-code-review", useCaseName: "Code Review Assistant", businessUnit: "R&D", modelId: "gpt-4o", region: "us-east-1", baseRequestsPerDay: 40000, gpuType: "A100", annualBudgetTCo2e: 15 },
  { useCaseId: "rd-drug", useCaseName: "Drug Discovery Screening", businessUnit: "R&D", modelId: "gpt-4o", region: "eu-west-1", baseRequestsPerDay: 50000, gpuType: "H100", annualBudgetTCo2e: 30 },
  { useCaseId: "rd-material", useCaseName: "Material Simulation", businessUnit: "R&D", modelId: "llama-3-70b", region: "eu-central-1", baseRequestsPerDay: 36000, gpuType: "A100", annualBudgetTCo2e: 26 },
  { useCaseId: "rd-patent", useCaseName: "Patent Analysis", businessUnit: "R&D", modelId: "llama-3-70b", region: "ca-central-1", baseRequestsPerDay: 28000, gpuType: "L4", annualBudgetTCo2e: 13 },
  { useCaseId: "rd-lab", useCaseName: "Lab Automation Agent", businessUnit: "R&D", modelId: "mistral-7b", region: "eu-north-1", baseRequestsPerDay: 92000, gpuType: "T4", annualBudgetTCo2e: 10 },
  { useCaseId: "rd-protein", useCaseName: "Protein Folding Ranking", businessUnit: "R&D", modelId: "gpt-4o", region: "ap-southeast-1", baseRequestsPerDay: 30000, gpuType: "H100", annualBudgetTCo2e: 34 },
  { useCaseId: "rd-climate", useCaseName: "Climate Modeling Copilot", businessUnit: "R&D", modelId: "llama-3-70b", region: "eu-west-1", baseRequestsPerDay: 25000, gpuType: "A100", annualBudgetTCo2e: 25 },

  { useCaseId: "corp-summarization", useCaseName: "Document Summarization", businessUnit: "Corporate", modelId: "gpt-4o", region: "eu-central-1", baseRequestsPerDay: 170000, gpuType: "A100", annualBudgetTCo2e: 20 },
  { useCaseId: "corp-fraud", useCaseName: "Fraud Analysis", businessUnit: "Corporate", modelId: "llama-3-70b", region: "eu-west-1", baseRequestsPerDay: 120000, gpuType: "L4", annualBudgetTCo2e: 19 },
  { useCaseId: "corp-hr", useCaseName: "HR Screening Assistant", businessUnit: "Corporate", modelId: "mistral-7b", region: "ca-central-1", baseRequestsPerDay: 80000, gpuType: "T4", annualBudgetTCo2e: 9 },
  { useCaseId: "corp-contract", useCaseName: "Contract Review", businessUnit: "Corporate", modelId: "gpt-4o", region: "us-east-1", baseRequestsPerDay: 65000, gpuType: "A100", annualBudgetTCo2e: 18 },
  { useCaseId: "corp-esg", useCaseName: "ESG Reporting Assistant", businessUnit: "Corporate", modelId: "llama-3-70b", region: "eu-north-1", baseRequestsPerDay: 70000, gpuType: "L4", annualBudgetTCo2e: 12 },
  { useCaseId: "corp-meeting", useCaseName: "Meeting Transcription", businessUnit: "Corporate", modelId: "mistral-7b", region: "ap-southeast-1", baseRequestsPerDay: 200000, gpuType: "T4", annualBudgetTCo2e: 11 },
];

export const HOURLY_GRID_INTENSITY: HourlyGridIntensity[] = [
  { region: "us-east-1", values: [430, 410, 390, 360, 330, 310, 300, 320, 350, 380, 400, 420, 430, 440, 435, 420, 410, 390, 370, 360, 350, 360, 390, 420] },
  { region: "eu-west-1", values: [300, 285, 270, 245, 220, 205, 195, 210, 240, 260, 280, 300, 320, 330, 320, 300, 280, 255, 240, 230, 220, 235, 260, 285] },
  { region: "eu-central-1", values: [85, 78, 70, 62, 55, 48, 45, 50, 60, 70, 78, 84, 90, 95, 92, 86, 80, 70, 62, 58, 55, 60, 70, 80] },
  { region: "eu-north-1", values: [22, 20, 18, 16, 14, 12, 10, 11, 13, 15, 16, 18, 20, 22, 21, 19, 17, 15, 14, 13, 12, 14, 16, 19] },
  { region: "ap-southeast-1", values: [460, 450, 435, 420, 400, 390, 385, 395, 410, 430, 450, 470, 480, 490, 485, 470, 455, 440, 425, 415, 405, 420, 440, 455] },
  { region: "ca-central-1", values: [150, 145, 140, 130, 120, 110, 105, 108, 115, 125, 132, 140, 150, 160, 155, 145, 138, 130, 122, 118, 115, 120, 130, 140] },
];
