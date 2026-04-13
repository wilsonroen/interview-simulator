"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MultipleChoiceOptions } from "./MultipleChoiceOptions";
import type { AnswerMode, GeneratedQuestion } from "@/lib/types";

interface AnswerPanelProps {
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  freeformAnswer: string;
  onFreeformChange: (v: string) => void;
  selectedOption: number | null;
  onOptionSelect: (idx: number) => void;
  question: GeneratedQuestion;
}

export function AnswerPanel({
  answerMode,
  onAnswerModeChange,
  freeformAnswer,
  onFreeformChange,
  selectedOption,
  onOptionSelect,
  question,
}: AnswerPanelProps) {
  const isMultipleChoice = answerMode === "multiple-choice";

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Switch
          id="answer-mode"
          checked={isMultipleChoice}
          onCheckedChange={(v) => onAnswerModeChange(v ? "multiple-choice" : "freeform")}
        />
        <Label htmlFor="answer-mode" className="text-sm font-medium cursor-pointer">
          {isMultipleChoice ? "Multiple Choice" : "Free-form Response"}
        </Label>
        <span className="text-xs text-slate-400">
          {isMultipleChoice
            ? "Select the best answer"
            : "Type your full response (STAR format recommended for behavioral questions)"}
        </span>
      </div>

      {isMultipleChoice ? (
        <MultipleChoiceOptions
          options={question.multipleChoiceOptions}
          selected={selectedOption}
          seed={question.question}
          onSelect={onOptionSelect}
        />
      ) : (
        <Textarea
          placeholder="Type your answer here… For behavioral questions, use the STAR format: Situation, Task, Action, Result."
          value={freeformAnswer}
          onChange={(e) => onFreeformChange(e.target.value)}
          rows={8}
          className="text-sm leading-relaxed resize-none"
        />
      )}
    </div>
  );
}
