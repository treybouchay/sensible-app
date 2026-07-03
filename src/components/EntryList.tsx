import type { FoodEntry } from "@/lib/types";
import { hasMacros } from "@/lib/types";
import { IconDots, IconTrash } from "./Icons";
import { JournalMacroBar, JournalMacroGrid } from "./MacroBar";

interface EntryListProps {
  entries: FoodEntry[];
  onRemove: (id: string) => void;
}

const MEAL_LABELS: Record<string, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
  other: "Other",
};

const SOURCE_LABELS: Record<string, string> = {
  gemini: "Gemini",
  ai: "AI",
  openfoodfacts: "Open Food Facts",
  usda: "USDA",
  local: "Database",
  mixed: "Mixed",
};

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function mealSummary(entry: FoodEntry): string {
  if (entry.items.length === 1) return entry.items[0].name;
  return entry.items.map((item) => item.name).join(" · ");
}

export function EntryList({ entries, onRemove }: EntryListProps) {
  if (entries.length === 0) {
    return (
      <div className="journal-card animate-fade-up">
        <div className="journal-card-inner flex flex-col items-center px-4 py-14 text-center">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary"
            style={{ opacity: 0.9 }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
            </svg>
          </div>
          <p className="mt-5 text-title font-bold" style={{ color: "var(--text)" }}>
            Nothing logged yet
          </p>
          <p className="mt-2 max-w-[260px] text-body" style={{ color: "var(--text-secondary)" }}>
            Tap the mic or type what you ate to see calories and macros here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <ul className="space-y-4" style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {entries.map((entry, i) => (
        <li key={entry.id} className="journal-card animate-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="journal-card-inner">
            {/* Meta row */}
            <div className="flex items-center justify-between gap-3">
              <span className="journal-source-label">
                {MEAL_LABELS[entry.meal] ?? "Other"}
                {entry.source && ` ${SOURCE_LABELS[entry.source] ?? entry.source}`}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-caption font-medium" style={{ color: "var(--text-muted)" }}>
                  {formatTime(entry.loggedAt)}
                </span>
                <button
                  type="button"
                  className="journal-menu-btn !w-auto !min-h-0 !mt-0"
                  aria-label="More options"
                >
                  <IconDots />
                </button>
              </div>
            </div>

            {/* Meal detail card */}
            <div className="journal-detail-box">
              <div className="journal-meal-summary">
                <p className="journal-meal-summary__title">{mealSummary(entry)}</p>
                <p className="journal-meal-summary__cal">{entry.totalCalories} cal</p>
              </div>

              {entry.totalMacros && hasMacros(entry.totalMacros) && (
                <JournalMacroBar macros={entry.totalMacros} />
              )}

              {entry.items.map((item, j) => (
                <div
                  key={j}
                  className={
                    j > 0 || (entry.totalMacros && hasMacros(entry.totalMacros))
                      ? "journal-detail-divider"
                      : "journal-detail-item-first"
                  }
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-body font-semibold" style={{ color: "var(--text)", margin: 0 }}>
                        {item.quantity > 1 && (
                          <span style={{ color: "var(--text-muted)" }}>{item.quantity}× </span>
                        )}
                        {item.name}
                      </p>
                      <p className="text-caption mt-1" style={{ color: "var(--text-muted)", margin: 0 }}>
                        {item.servingDescription}
                      </p>
                    </div>
                    <p
                      className="shrink-0 text-body font-bold tabular-nums"
                      style={{ color: "var(--text)", margin: 0 }}
                    >
                      {item.calories} cal
                    </p>
                  </div>
                  {item.macros && hasMacros(item.macros) && (
                    <JournalMacroGrid macros={item.macros} />
                  )}
                </div>
              ))}
            </div>

            <p className="journal-transcript">&ldquo;{entry.transcript}&rdquo;</p>

            <button
              type="button"
              onClick={() => onRemove(entry.id)}
              className="btn-ghost danger journal-remove-btn !pl-0"
              style={{ fontSize: 14 }}
            >
              <IconTrash />
              Remove
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
