interface ImprovementsListProps {
  improvements: string[];
}

export function ImprovementsList({ improvements }: ImprovementsListProps) {
  if (!improvements.length) return null;
  return (
    <div>
      <h3 className="text-sm font-semibold text-amber-700 uppercase tracking-wide mb-3">
        Areas to Improve
      </h3>
      <ul className="space-y-2">
        {improvements.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
            <span className="mt-0.5 shrink-0 text-amber-500">△</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
