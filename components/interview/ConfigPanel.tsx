"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JdInput } from "./JdInput";
import type { QuestionType, Difficulty } from "@/lib/types";

interface ConfigPanelProps {
  questionType: QuestionType;
  difficulty: Difficulty;
  jobDescription: string;
  onQuestionTypeChange: (v: QuestionType) => void;
  onDifficultyChange: (v: Difficulty) => void;
  onJobDescriptionChange: (v: string) => void;
}

export function ConfigPanel({
  questionType,
  difficulty,
  jobDescription,
  onQuestionTypeChange,
  onDifficultyChange,
  onJobDescriptionChange,
}: ConfigPanelProps) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="question-type">Question Type</Label>
          <Select value={questionType} onValueChange={(v) => v && onQuestionTypeChange(v as QuestionType)}>
            <SelectTrigger id="question-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="behavioral">Behavioral (STAR)</SelectItem>
              <SelectItem value="open-ended-case">Open-ended Case</SelectItem>
              <SelectItem value="situational">Situational Judgment</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="difficulty">Difficulty</Label>
          <Select value={difficulty} onValueChange={(v) => v && onDifficultyChange(v as Difficulty)}>
            <SelectTrigger id="difficulty">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <JdInput value={jobDescription} onChange={onJobDescriptionChange} />
    </div>
  );
}
