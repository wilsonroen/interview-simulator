import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/lib/anthropic";
import { buildAnswerAnalysisPrompt } from "@/lib/prompts";
import { extractJson } from "@/lib/utils";
import type { QuestionType, UserProfile, FeedbackResult } from "@/lib/types";

export async function POST(req: NextRequest) {
  let body: {
    question?: string;
    answer?: string;
    questionType?: QuestionType;
    userProfile?: UserProfile;
    isMultipleChoice?: boolean;
    multipleChoiceOptions?: string[];
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { question, answer, questionType, userProfile, isMultipleChoice, multipleChoiceOptions } = body;

  if (!question || !answer || !questionType || !userProfile) {
    return NextResponse.json(
      { error: "Missing required fields: question, answer, questionType, userProfile" },
      { status: 400 }
    );
  }

  const prompt = buildAnswerAnalysisPrompt(
    question,
    answer,
    questionType,
    userProfile,
    isMultipleChoice ?? false,
    multipleChoiceOptions
  );

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 2048,
      messages: [{ role: "user", content: prompt }],
    });

    const raw = (message.content[0] as { type: string; text: string }).text;
    const parsed = JSON.parse(extractJson(raw)) as Omit<FeedbackResult, "question" | "answer" | "questionType">;

    const result: FeedbackResult = {
      ...parsed,
      question,
      answer,
      questionType,
    };

    return NextResponse.json(result);
  } catch (err) {
    console.error("analyze-answer error:", err);
    return NextResponse.json({ error: "Failed to analyze answer" }, { status: 500 });
  }
}
