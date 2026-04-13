"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScoreBadge } from "./ScoreBadge";
import { StrengthsList } from "./StrengthsList";
import { ImprovementsList } from "./ImprovementsList";
import { StarAnalysis } from "./StarAnalysis";
import { cn } from "@/lib/utils";
import type { FeedbackResult } from "@/lib/types";

export function FeedbackShell() {
  const router = useRouter();
  const [result, setResult] = useState<FeedbackResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = sessionStorage.getItem("interviewFeedback");
    if (raw) {
      try {
        setResult(JSON.parse(raw) as FeedbackResult);
      } catch {
        setResult(null);
      }
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-slate-500 text-sm">Loading feedback…</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-3">No session found</h2>
        <p className="text-slate-600 mb-6 max-w-sm">
          It looks like you haven&apos;t completed an interview session yet.
        </p>
        <Link
          href="/interview"
          className={cn(buttonVariants(), "bg-blue-600 hover:bg-blue-500 text-white border-transparent")}
        >
          Start Practicing
        </Link>
      </div>
    );
  }

  function handleNextQuestion() {
    sessionStorage.removeItem("interviewFeedback");
    router.push("/interview");
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Your Feedback</h1>
        <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-slate-500")}>
          Home
        </Link>
      </div>

      {/* Score + Summary */}
      <Card className="border-slate-200 shadow-sm">
        <CardContent className="pt-6 pb-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-8">
            <div className="shrink-0">
              <ScoreBadge score={result.score} />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-base font-semibold text-slate-900 mb-2">Overall Assessment</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{result.summary}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question recap */}
      <Card className="border-slate-100 bg-slate-50 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wide">
            The Question
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-800 leading-relaxed">{result.question}</p>
          <Separator className="my-3" />
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">Your Answer</p>
          <p className="text-sm text-slate-700 leading-relaxed italic">{result.answer}</p>
        </CardContent>
      </Card>

      {/* Strengths + Improvements */}
      <Card className="border-slate-200 shadow-sm">
        <CardContent className="pt-6 pb-6 space-y-5">
          <StrengthsList strengths={result.strengths} />
          {result.strengths.length > 0 && result.improvements.length > 0 && (
            <Separator />
          )}
          <ImprovementsList improvements={result.improvements} />
        </CardContent>
      </Card>

      {/* STAR Analysis — behavioral only */}
      {result.starAnalysis && (
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="pt-6 pb-6">
            <StarAnalysis analysis={result.starAnalysis} />
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          onClick={handleNextQuestion}
          className="flex-1 bg-blue-600 hover:bg-blue-500 text-white border-transparent"
          size="lg"
        >
          Next Question
        </Button>
        <Link
          href="/onboarding"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "flex-1 border-slate-300 text-slate-700 text-center"
          )}
        >
          Edit Profile
        </Link>
      </div>
    </div>
  );
}
