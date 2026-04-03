import Link from "next/link";
import { Leaf } from "lucide-react";
import { TimeRangeToggle } from "@/components/shared/TimeRangeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-700/70 bg-slate-950/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-slate-100">
          <Leaf className="size-5 text-emerald-400" />
          <span className="text-sm font-semibold tracking-wide">AI Carbon Cockpit</span>
        </Link>
        <div className="flex items-center gap-3">
          <TimeRangeToggle />
          <span className="font-mono text-xs text-emerald-300">Inference Scope Only</span>
        </div>
      </div>
    </header>
  );
}
