import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/lib/anthropic";
import { buildQuestionGenerationPrompt } from "@/lib/prompts";
import { extractJson } from "@/lib/utils";
import type { QuestionType, Difficulty, UserProfile } from "@/lib/types";

export async function POST(req: NextRequest) {
  let body: {
    questionType?: QuestionType;
    difficulty?: Difficulty;
    userProfile?: UserProfile;
    jobDescription?: string;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { questionType, difficulty, userProfile, jobDescription } = body;

  if (!questionType || !difficulty || !userProfile) {
    return NextResponse.json({ error: "Missing required fields: questionType, difficulty, userProfile" }, { status: 400 });
  }

  const prompt = buildQuestionGenerationPrompt(
    questionType,
    difficulty,
    userProfile,
    jobDescription
  );

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    const raw = (message.content[0] as { type: string; text: string }).text;
    const parsed = JSON.parse(extractJson(raw));
    return NextResponse.json(parsed);
  } catch (err) {
    console.error("generate-question error:", err);
    return NextResponse.json({ error: "Failed to generate question" }, { status: 500 });
  }
}
