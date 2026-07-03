import type { Macros } from "@/lib/types";
import { formatMacroGram } from "@/lib/types";
import { MacroBar } from "./MacroBar";

interface InsightsPanelProps {
  totalCalories: number;
  goal: number;
  entryCount: number;
  macros: Macros;
  onOpenJournal?: () => void;
}

export function InsightsPanel({ totalCalories, goal, entryCount, macros, onOpenJournal }: InsightsPanelProps) {
  const avgPerEntry = entryCount > 0 ? Math.round(totalCalories / entryCount) : 0;
  const pctOfGoal = goal > 0 ? Math.round((totalCalories / goal) * 100) : 0;

  return (
    <div className="space-y-4 animate-fade-up">
      <div className="glass-card p-6">
        <h2 className="text-headline font-bold" style={{ color: "var(--text)", fontSize: 24 }}>
          Today&apos;s insights
        </h2>
        <p className="mt-1 text-body" style={{ color: "var(--text-secondary)" }}>
          How your day is tracking against your goal.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {[
            { label: "Entries", value: String(entryCount) },
            { label: "Avg / entry", value: `${avgPerEntry} cal` },
            { label: "% of goal", value: `${pctOfGoal}%` },
            { label: "Remaining", value: `${Math.max(goal - totalCalories, 0)} cal` },
          ].map((stat) => (
            <div key={stat.label} className="surface-card p-4">
              <p className="text-caption font-semibold uppercase" style={{ color: "var(--text-muted)" }}>
                {stat.label}
              </p>
              <p className="mt-1 text-title font-bold" style={{ color: "var(--text)" }}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {onOpenJournal && (
          <button
            type="button"
            onClick={onOpenJournal}
            className="btn-secondary w-full mt-5 gap-2"
          >
            View journal{entryCount > 0 ? ` (${entryCount})` : ""}
          </button>
        )}
      </div>

      {(macros.protein > 0 || macros.carbs > 0 || macros.fat > 0) && (
        <div className="glass-card p-6">
          <p className="text-title font-bold" style={{ color: "var(--text)" }}>
            Macro breakdown
          </p>
          <p className="mt-1 text-caption" style={{ color: "var(--text-secondary)" }}>
            Totals from everything logged today
          </p>
          <MacroBar macros={macros} />
          <div className="mt-6 space-y-3">
            {[
              { label: "Protein", value: macros.protein, max: 150, color: "#8b5cf6" },
              { label: "Carbs", value: macros.carbs, max: 250, color: "#ffb347" },
              { label: "Fat", value: macros.fat, max: 100, color: "#ff8a8a" },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between text-caption mb-1">
                  <span style={{ color: "var(--text-secondary)" }}>{row.label}</span>
                  <span className="font-semibold" style={{ color: "var(--text)" }}>
                    {formatMacroGram(row.value)}g
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full" style={{ background: "var(--surface-alt)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min((row.value / row.max) * 100, 100)}%`,
                      background: row.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
