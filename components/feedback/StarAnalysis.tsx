"use client";

import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import type { StarAnalysis as StarAnalysisType } from "@/lib/types";

interface StarAnalysisProps {
  analysis: StarAnalysisType;
}

const components: {
  key: keyof StarAnalysisType;
  label: string;
  description: string;
  color: string;
}[] = [
  {
    key: "situation",
    label: "S — Situation",
    description: "Did you establish context?",
    color: "text-purple-700 bg-purple-50 border-purple-200",
  },
  {
    key: "task",
    label: "T — Task",
    description: "Did you define your responsibility?",
    color: "text-blue-700 bg-blue-50 border-blue-200",
  },
  {
    key: "action",
    label: "A — Action",
    description: "Did you describe what you did?",
    color: "text-teal-700 bg-teal-50 border-teal-200",
  },
  {
    key: "result",
    label: "R — Result",
    description: "Did you quantify the outcome?",
    color: "text-emerald-700 bg-emerald-50 border-emerald-200",
  },
];

export function StarAnalysis({ analysis }: StarAnalysisProps) {
  const [open, setOpen] = useState(true);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
          STAR Framework Breakdown
        </h3>
        <CollapsibleTrigger
          className="text-xs text-slate-500 hover:text-slate-700 transition-colors px-2 py-1 rounded hover:bg-slate-100"
        >
          {open ? "Collapse" : "Expand"}
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {components.map(({ key, label, description, color }) => (
            <div key={key} className={cn("rounded-lg border p-3", color)}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold">{label}</span>
                <span className="text-xs opacity-60">{description}</span>
              </div>
              <p className="text-xs leading-relaxed opacity-90">{analysis[key]}</p>
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
