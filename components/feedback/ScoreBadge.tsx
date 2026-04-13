import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
}

function getScoreColor(score: number) {
  if (score >= 90) return { ring: "stroke-emerald-500", text: "text-emerald-600", label: "Exceptional" };
  if (score >= 75) return { ring: "stroke-blue-500", text: "text-blue-600", label: "Strong" };
  if (score >= 60) return { ring: "stroke-yellow-500", text: "text-yellow-600", label: "Adequate" };
  if (score >= 45) return { ring: "stroke-orange-500", text: "text-orange-600", label: "Needs Work" };
  return { ring: "stroke-red-500", text: "text-red-600", label: "Significant Gaps" };
}

export function ScoreBadge({ score: rawScore }: ScoreBadgeProps) {
  const score = Math.max(0, Math.min(100, rawScore));
  const { ring, text, label } = getScoreColor(score);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <svg width="128" height="128" viewBox="0 0 128 128">
          <circle
            cx="64" cy="64" r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            className="text-slate-100"
          />
          <circle
            cx="64" cy="64" r={radius}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 64 64)"
            className={ring}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("text-3xl font-bold", text)}>{score}</span>
          <span className="text-xs text-slate-400">/100</span>
        </div>
      </div>
      <span className={cn("text-sm font-semibold", text)}>{label}</span>
    </div>
  );
}
