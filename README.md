# AI Carbon Cockpit

Hackathon prototype for CSRD Leads and Product Owners to monitor and optimize AI inference environmental impact.

## Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- Shadcn/UI + Lucide React
- Recharts for charts
- `html2canvas` + `jspdf` for CSRD-ready PDF export

## Features

- Global dashboard with:
  - Annual AI Carbon Budget progress bar and critical alerting
  - KPI cards including Projected Annual Savings
  - Heatmap with pulse animation for high CO2e cells
  - Use case ranking table with Carbon Efficiency Score (inferences/kgCO2)
- Drill-down view per use case:
  - Cost vs Carbon correlation chart
  - Inference volume chart
  - Smart Optimizer (region switch + model switch)
  - CSRD-ready PDF export + simulated email alert setup
- Demo mode:
  - Floating Demo Controller to trigger sudden peaks live
  - Keyboard shortcut: `Ctrl+Shift+D`

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Quality

```bash
npm run lint
npm run build
```

Both commands currently pass.
