export type QuestionType = "behavioral" | "open-ended-case" | "situational";
export type Difficulty = "easy" | "medium" | "hard";
export type AnswerMode = "freeform" | "multiple-choice";

export interface UserProfile {
  name: string;
  industry: string;
  role: string;
  yearsOfExperience: number;
  careerGoals: string;
}

export interface GeneratedQuestion {
  question: string;
  context: string;
  multipleChoiceOptions: [string, string, string, string];
}

export interface StarAnalysis {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface FeedbackResult {
  strengths: string[];
  improvements: string[];
  starAnalysis?: StarAnalysis;
  score: number;
  summary: string;
  question: string;
  answer: string;
  questionType: QuestionType;
}

export interface InterviewSession {
  questionType: QuestionType;
  difficulty: Difficulty;
  jobDescription: string;
  generatedQuestion: GeneratedQuestion | null;
  userAnswer: string;
  selectedOption: number | null;
  answerMode: AnswerMode;
}
