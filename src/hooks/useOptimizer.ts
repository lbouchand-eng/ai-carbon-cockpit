"use client";

import { useMemo } from "react";
import { computeCombinedOptimization } from "@/lib/carbonEngine";
import { CloudRegion, ModelId, UseCaseMetrics } from "@/lib/types";

export function useOptimizer(useCase: UseCaseMetrics, region: CloudRegion, model: ModelId) {
  return useMemo(() => computeCombinedOptimization(useCase, region, model), [useCase, region, model]);
}
