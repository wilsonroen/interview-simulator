"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ConfigPanel } from "./ConfigPanel";
import { QuestionDisplay } from "./QuestionDisplay";
import { AnswerPanel } from "./AnswerPanel";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useInterview } from "@/hooks/useInterview";
import type { AnswerMode, Difficulty, GeneratedQuestion, QuestionType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function InterviewShell() {
  const router = useRouter();
  const { profile, loaded } = useUserProfile();
  const { generating, submitting, error, generateQuestion, analyzeAnswer } = useInterview();

  // Config state
  const [questionType, setQuestionType] = useState<QuestionType>("behavioral");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [jobDescription, setJobDescription] = useState("");

  // Session state
  const [generatedQuestion, setGeneratedQuestion] = useState<GeneratedQuestion | null>(null);
  const [answerMode, setAnswerMode] = useState<AnswerMode>("freeform");
  const [freeformAnswer, setFreeformAnswer] = useState("");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  if (error) {
    toast.error(error);
  }

  if (loaded && !profile) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-3">Profile not set up yet</h2>
        <p className="text-slate-600 mb-6 max-w-sm">
          Set up your profile first so we can tailor questions to your background.
        </p>
        <Link
          href="/onboarding"
          className={cn(buttonVariants(), "bg-blue-600 hover:bg-blue-500 text-white border-transparent")}
        >
          Set Up Profile
        </Link>
      </div>
    );
  }

  async function handleGenerate() {
    if (!profile) return;
    const q = await generateQuestion(questionType, difficulty, profile, jobDescription || undefined);
    if (q) {
      setGeneratedQuestion(q);
      setFreeformAnswer("");
      setSelectedOption(null);
      setAnswerMode("freeform");
    }
  }

  async function handleSubmit() {
    if (!profile || !generatedQuestion) return;

    const isMultipleChoice = answerMode === "multiple-choice";
    const answer = isMultipleChoice
      ? generatedQuestion.multipleChoiceOptions[selectedOption!]
      : freeformAnswer.trim();

    if (!answer) {
      toast.error("Please provide an answer before submitting.");
      return;
    }

    const result = await analyzeAnswer({
      question: generatedQuestion.question,
      answer,
      questionType,
      userProfile: profile,
      isMultipleChoice,
      multipleChoiceOptions: isMultipleChoice
        ? generatedQuestion.multipleChoiceOptions
        : undefined,
    });

    if (result) {
      sessionStorage.setItem("interviewFeedback", JSON.stringify(result));
      router.push("/feedback");
    }
  }

  const canSubmit =
    generatedQuestion &&
    (answerMode === "freeform" ? freeformAnswer.trim().length > 0 : selectedOption !== null);

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Interview Practice</h1>
          {profile && (
            <p className="text-sm text-slate-500 mt-0.5">
              {profile.name} · {profile.role}
            </p>
          )}
        </div>
        <Link
          href="/onboarding"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-slate-500")}
        >
          Edit Profile
        </Link>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-slate-700">
            Configure Your Question
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ConfigPanel
            questionType={questionType}
            difficulty={difficulty}
            jobDescription={jobDescription}
            onQuestionTypeChange={setQuestionType}
            onDifficultyChange={setDifficulty}
            onJobDescriptionChange={setJobDescription}
          />
          <Button
            onClick={handleGenerate}
            disabled={generating || !loaded}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white border-transparent"
          >
            {generating ? "Generating…" : generatedQuestion ? "Generate New Question" : "Generate Question"}
          </Button>
        </CardContent>
      </Card>

      {generatedQuestion && (
        <>
          <QuestionDisplay
            question={generatedQuestion}
            questionType={questionType}
            difficulty={difficulty}
          />

          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-slate-700">Your Answer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnswerPanel
                answerMode={answerMode}
                onAnswerModeChange={setAnswerMode}
                freeformAnswer={freeformAnswer}
                onFreeformChange={setFreeformAnswer}
                selectedOption={selectedOption}
                onOptionSelect={setSelectedOption}
                question={generatedQuestion}
              />
              <Separator />
              <Button
                onClick={handleSubmit}
                disabled={!canSubmit || submitting}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white border-transparent"
                size="lg"
              >
                {submitting ? "Analyzing…" : "Submit for Feedback"}
              </Button>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
