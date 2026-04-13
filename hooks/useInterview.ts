"use client";

import { useState, useCallback } from "react";
import type {
  QuestionType,
  Difficulty,
  GeneratedQuestion,
  FeedbackResult,
  UserProfile,
} from "@/lib/types";

export function useInterview() {
  const [generating, setGenerating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateQuestion = useCallback(
    async (
      questionType: QuestionType,
      difficulty: Difficulty,
      userProfile: UserProfile,
      jobDescription?: string
    ): Promise<GeneratedQuestion | null> => {
      setGenerating(true);
      setError(null);
      try {
        const res = await fetch("/api/generate-question", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ questionType, difficulty, userProfile, jobDescription }),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error ?? "Failed to generate question");
        }
        return (await res.json()) as GeneratedQuestion;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        return null;
      } finally {
        setGenerating(false);
      }
    },
    []
  );

  const analyzeAnswer = useCallback(
    async (params: {
      question: string;
      answer: string;
      questionType: QuestionType;
      userProfile: UserProfile;
      isMultipleChoice: boolean;
      multipleChoiceOptions?: string[];
    }): Promise<FeedbackResult | null> => {
      setSubmitting(true);
      setError(null);
      try {
        const res = await fetch("/api/analyze-answer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(params),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error ?? "Failed to analyze answer");
        }
        return (await res.json()) as FeedbackResult;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        return null;
      } finally {
        setSubmitting(false);
      }
    },
    []
  );

  return { generating, submitting, error, generateQuestion, analyzeAnswer };
}
