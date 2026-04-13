"use client";

import { useMemo } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { seededShuffle } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface MultipleChoiceOptionsProps {
  options: [string, string, string, string];
  selected: number | null;
  seed: string;
  onSelect: (originalIndex: number) => void;
}

export function MultipleChoiceOptions({
  options,
  selected,
  seed,
  onSelect,
}: MultipleChoiceOptionsProps) {
  // Shuffle indices so displayed order differs from original, but stays stable per question
  const shuffledIndices = useMemo(
    () => seededShuffle([0, 1, 2, 3], seed),
    [seed]
  );

  return (
    <RadioGroup
      value={selected !== null ? String(selected) : undefined}
      onValueChange={(v) => onSelect(Number(v))}
      className="space-y-3"
    >
      {shuffledIndices.map((origIdx, displayIdx) => {
        const letter = String.fromCharCode(65 + displayIdx); // A, B, C, D
        const isSelected = selected === origIdx;
        return (
          <label
            key={origIdx}
            htmlFor={`option-${origIdx}`}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors",
              isSelected
                ? "border-blue-500 bg-blue-50"
                : "border-slate-200 bg-white hover:bg-slate-50"
            )}
          >
            <RadioGroupItem value={String(origIdx)} id={`option-${origIdx}`} className="mt-0.5" />
            <div className="flex items-start gap-2">
              <span className="shrink-0 text-xs font-semibold text-slate-500 mt-0.5">{letter}.</span>
              <span className="text-sm text-slate-800 leading-relaxed">{options[origIdx]}</span>
            </div>
          </label>
        );
      })}
    </RadioGroup>
  );
}
