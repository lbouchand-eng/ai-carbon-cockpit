"use client";

import { notFound, useParams } from "next/navigation";
import { CostCarbonChart } from "@/components/detail/CostCarbonChart";
import { ExportPdfButton } from "@/components/detail/ExportPdfButton";
import { InferenceVolumeChart } from "@/components/detail/InferenceVolumeChart";
import { UseCaseSummary } from "@/components/detail/UseCaseSummary";
import { SmartOptimizer } from "@/components/optimizer/SmartOptimizer";
import { EmailAlertDialog } from "@/components/shared/EmailAlertDialog";
import { useDashboardData } from "@/hooks/useDashboardData";

export default function UseCaseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { useCases } = useDashboardData();
  const useCase = useCases.find((u) => u.useCaseId === id);
  if (!useCase) return notFound();

  return (
    <section id="detail-report" className="space-y-4">
      <UseCaseSummary useCase={useCase} />
      <div className="grid gap-4 lg:grid-cols-2">
        <CostCarbonChart data={useCase.dailyBreakdown} />
        <InferenceVolumeChart data={useCase.dailyBreakdown} />
      </div>
      <SmartOptimizer useCase={useCase} />
      <div className="flex flex-wrap gap-3">
        <ExportPdfButton />
        <EmailAlertDialog />
      </div>
    </section>
  );
}
