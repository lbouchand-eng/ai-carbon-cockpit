"use client";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ExportPdfButton({ targetId = "detail-report" }: { targetId?: string }) {
  const onExport = async () => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const root = document.documentElement;
    root.classList.add("pdf-export");
    try {
      const canvas = await html2canvas(target, {
        backgroundColor: "#0f172a",
        onclone: (doc) => {
          const cloneTarget = doc.getElementById(targetId);
          if (!cloneTarget) return;

          const all = [cloneTarget, ...Array.from(cloneTarget.querySelectorAll("*"))] as HTMLElement[];
          for (const el of all) {
            const cs = doc.defaultView?.getComputedStyle(el);
            if (!cs) continue;
            el.style.color = cs.color;
            el.style.backgroundColor = cs.backgroundColor;
            el.style.borderColor = cs.borderColor;
            el.style.outlineColor = cs.outlineColor;
            el.style.textDecorationColor = cs.textDecorationColor;
            el.style.boxShadow = cs.boxShadow;
          }
        },
      });
      const img = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      pdf.text("AI Inference Environmental Report", 12, 12);
      pdf.text("Compliance Statement (CSRD Article 29 / ESRS E1):", 12, 18);
      pdf.setFontSize(10);
      pdf.text("This report uses a location-based Scope 2 approach for AI inference workloads.", 12, 24);
      pdf.text("Data sources: regional grid intensity factors and simulated cloud telemetry.", 12, 29);
      pdf.addImage(img, "PNG", 10, 36, 190, 240);
      pdf.save("csrd-ai-inference-report.pdf");
    } finally {
      root.classList.remove("pdf-export");
    }
  };

  return (
    <Button onClick={onExport} className="bg-emerald-600 hover:bg-emerald-500">
      <Download className="mr-2 size-4" />
      Export CSRD-ready PDF
    </Button>
  );
}
