interface StrengthsListProps {
  strengths: string[];
}

export function StrengthsList({ strengths }: StrengthsListProps) {
  if (!strengths.length) return null;
  return (
    <div>
      <h3 className="text-sm font-semibold text-emerald-700 uppercase tracking-wide mb-3">
        Strengths
      </h3>
      <ul className="space-y-2">
        {strengths.map((s, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
            <span className="mt-0.5 shrink-0 text-emerald-500">✓</span>
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
