import type { QuestionType, Difficulty, UserProfile } from "./types";

export function buildQuestionGenerationPrompt(
  questionType: QuestionType,
  difficulty: Difficulty,
  userProfile: UserProfile,
  jobDescription?: string
): string {
  const difficultyGuide: Record<Difficulty, string> = {
    easy: "suitable for entry-level candidates, straightforward scenarios with clear right approaches",
    medium: "requires nuanced thinking, multiple stakeholders or competing priorities",
    hard: "ambiguous, high-stakes, involves trade-offs with no clean answer",
  };

  const typeGuide: Record<QuestionType, string> = {
    behavioral:
      "a past-experience behavioral question using STAR format cues. Start with 'Tell me about a time when...' or 'Describe a situation where...'",
    "open-ended-case":
      "an open-ended case question presenting a business or technical problem. Include relevant data points or constraints.",
    situational:
      "a hypothetical situational judgment question starting with 'Imagine you are...' or 'You have just been assigned...'",
  };

  const jdBlock = jobDescription
    ? `\n<job_description>\n${jobDescription.slice(0, 4000)}\n</job_description>`
    : "";

  return `You are an expert technical interviewer and career coach.

<candidate_profile>
Name: ${userProfile.name}
Industry: ${userProfile.industry}
Current Role: ${userProfile.role}
Years of Experience: ${userProfile.yearsOfExperience}
Career Goals: ${userProfile.careerGoals}
</candidate_profile>${jdBlock}

Generate ${typeGuide[questionType]} for this candidate. The difficulty level is ${difficulty}: ${difficultyGuide[difficulty]}.

Tailor the question specifically to the candidate's industry (${userProfile.industry}) and role (${userProfile.role}).
${jobDescription ? "Also incorporate themes and requirements from the job description above." : ""}

Respond ONLY with valid JSON matching this exact schema — no markdown fences, no explanation:
{
  "question": "<the full interview question>",
  "context": "<1-2 sentences of additional context or background for the candidate, or empty string>",
  "multipleChoiceOptions": [
    "<option A>",
    "<option B>",
    "<option C>",
    "<option D>"
  ]
}

The four multipleChoiceOptions should include: one strong best-practice answer, one plausible but incomplete answer, one that sounds confident but contains a key flaw, and one that is too vague or generic. Shuffle the order randomly so the best answer is not always first.`;
}

export function buildAnswerAnalysisPrompt(
  question: string,
  answer: string,
  questionType: QuestionType,
  userProfile: UserProfile,
  isMultipleChoice: boolean,
  multipleChoiceOptions?: string[]
): string {
  const answerBlock = isMultipleChoice
    ? `The candidate selected this multiple-choice option:\n"${answer}"\n\nAll options presented were:\n${(multipleChoiceOptions ?? []).map((o, i) => `${i + 1}. ${o}`).join("\n")}`
    : `The candidate's free-form response:\n<answer>\n${answer}\n</answer>`;

  const starInstruction =
    questionType === "behavioral"
      ? `Include a "starAnalysis" object evaluating how well the candidate covered each STAR component:
- situation: did they establish context clearly?
- task: did they define their specific responsibility?
- action: did they describe concrete steps they took?
- result: did they quantify or qualify the outcome?
Each value should be 1–2 sentences of specific, constructive feedback.`
      : `Do NOT include a "starAnalysis" field.`;

  const starField =
    questionType === "behavioral"
      ? `"starAnalysis": { "situation": "<feedback>", "task": "<feedback>", "action": "<feedback>", "result": "<feedback>" },`
      : "";

  return `You are an expert interview coach evaluating a candidate's interview response.

<candidate_profile>
Name: ${userProfile.name}
Industry: ${userProfile.industry}
Current Role: ${userProfile.role}
Years of Experience: ${userProfile.yearsOfExperience}
Career Goals: ${userProfile.careerGoals}
</candidate_profile>

<question>
${question}
</question>

${answerBlock}

Evaluate this response fairly for someone at the ${userProfile.yearsOfExperience}-year experience level in ${userProfile.industry}.

${starInstruction}

Respond ONLY with valid JSON matching this exact schema — no markdown fences, no explanation:
{
  "strengths": ["<specific strength 1>", "<specific strength 2>"],
  "improvements": ["<specific gap or missed point 1>", "<specific gap or missed point 2>"],
  ${starField}
  "score": <integer 0-100>,
  "summary": "<2-3 sentence overall assessment>"
}

Scoring guide: 90-100 = exceptional, 75-89 = strong, 60-74 = adequate, 45-59 = needs work, below 45 = significant gaps.
Be honest, specific, and constructive. Do not inflate scores. Reference details from the answer when giving feedback.`;
}
