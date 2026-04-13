import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { GeneratedQuestion, QuestionType, Difficulty } from "@/lib/types";

const typeLabels: Record<QuestionType, string> = {
  behavioral: "Behavioral",
  "open-ended-case": "Case",
  situational: "Situational",
};

const difficultyColors: Record<Difficulty, string> = {
  easy: "bg-green-100 text-green-700 border-green-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  hard: "bg-red-100 text-red-700 border-red-200",
};

interface QuestionDisplayProps {
  question: GeneratedQuestion;
  questionType: QuestionType;
  difficulty: Difficulty;
}

export function QuestionDisplay({ question, questionType, difficulty }: QuestionDisplayProps) {
  return (
    <Card className="border-blue-100 bg-blue-50/50 shadow-sm">
      <CardContent className="pt-5 pb-5">
        <div className="mb-3 flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs text-blue-700 border-blue-200 bg-blue-50">
            {typeLabels[questionType]}
          </Badge>
          <Badge
            variant="outline"
            className={`text-xs capitalize ${difficultyColors[difficulty]}`}
          >
            {difficulty}
          </Badge>
        </div>
        <p className="text-base font-medium text-slate-900 leading-relaxed">
          {question.question}
        </p>
        {question.context && (
          <p className="mt-3 text-sm text-slate-600 italic border-l-2 border-blue-300 pl-3">
            {question.context}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
