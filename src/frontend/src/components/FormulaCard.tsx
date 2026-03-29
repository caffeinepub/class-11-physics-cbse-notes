import type { FormulaData } from "@/data/physicsNotes";

interface FormulaCardProps {
  formula: FormulaData;
}

export function FormulaCard({ formula }: FormulaCardProps) {
  return (
    <div className="formula-card rounded-xl border border-primary/20 bg-accent/30 p-4 flex flex-col gap-2 hover:shadow-md transition-shadow">
      <p className="text-xs font-semibold text-primary uppercase tracking-wider">
        {formula.name}
      </p>
      <div className="bg-card rounded-lg px-3 py-2 border border-border">
        <code className="text-sm font-bold text-foreground formula-pill block text-center">
          {formula.expression}
        </code>
      </div>
      {formula.variables.length > 0 && (
        <ul className="space-y-0.5 mt-1">
          {formula.variables.map((v) => (
            <li
              key={v}
              className="text-xs text-muted-foreground flex items-start gap-1.5"
            >
              <span className="text-primary mt-0.5">·</span>
              <span>{v}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
