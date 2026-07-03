"use client";

import type { RefObject } from "react";
import type { DailyLog, Macros } from "@/lib/types";
import { EntryList } from "../EntryList";
import type { FoodInputHandle } from "../FoodInput";
import { IconFilter } from "../Icons";
import { InsightsPanel } from "../InsightsPanel";
import { MacroBar } from "../MacroBar";
import { QuickPrompts } from "../QuickPrompts";
import { DesktopCalorieRow } from "./DesktopCalorieRing";
import { DesktopFoodBar } from "./DesktopFoodBar";
import type { DesktopNav } from "./DesktopSidebar";
import { DesktopSidebar } from "./DesktopSidebar";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

interface DesktopShellProps {
  log: DailyLog;
  desktopNav: DesktopNav;
  onNavigate: (nav: DesktopNav) => void;
  totalCalories: number;
  dailyMacros: Macros;
  entryCount: number;
  textInput: string;
  onTextChange: (v: string) => void;
  onSubmit: (text: string) => void;
  onRemoveEntry: (id: string) => void;
  onClearToday: () => void;
  loading: boolean;
  error: string | null;
  warning: string | null;
  onListeningChange: (listening: boolean) => void;
  foodInputRef: RefObject<FoodInputHandle | null>;
  editingGoal: boolean;
  goalInput: string;
  onGoalInputChange: (v: string) => void;
  onEditGoal: () => void;
  onSaveGoal: () => void;
  onOpenJournal: () => void;
  onQuickPrompt: (transcript: string) => void;
}

export function DesktopShell({
  log,
  desktopNav,
  onNavigate,
  totalCalories,
  dailyMacros,
  entryCount,
  textInput,
  onTextChange,
  onSubmit,
  onRemoveEntry,
  onClearToday,
  loading,
  error,
  warning,
  onListeningChange,
  foodInputRef,
  editingGoal,
  goalInput,
  onGoalInputChange,
  onEditGoal,
  onSaveGoal,
  onOpenJournal,
  onQuickPrompt,
}: DesktopShellProps) {
  const showFoodBar = desktopNav === "today" || desktopNav === "journal";

  return (
    <div className="layout-desktop">
      <DesktopSidebar active={desktopNav} onNavigate={onNavigate} entryCount={entryCount} />

      <div className="desktop-main">
        <div className="desktop-main-bg" aria-hidden />
        <div className="desktop-main-content">
              {desktopNav === "today" && (
                <>
                  <header className="desktop-header">
                    <div>
                      <h1 className="text-headline" style={{ color: "var(--text)", margin: 0 }}>
                        {getGreeting()}, Trevor.
                      </h1>
                      <p style={{ margin: "8px 0 0", fontSize: 16, color: "#bdb4d6" }}>
                        Let&apos;s make it a sensible day.
                      </p>
                    </div>
                    <div className="desktop-header-actions">
                      {editingGoal ? (
                        <>
                          <input
                            type="number"
                            value={goalInput}
                            onChange={(e) => onGoalInputChange(e.target.value)}
                            className="input-modern w-28 !min-h-10 !rounded-xl !py-0 text-center text-sm font-bold"
                            min={500}
                            max={9999}
                          />
                          <button type="button" onClick={onSaveGoal} className="btn-primary !min-h-10 !px-4 !text-sm">
                            Save
                          </button>
                        </>
                      ) : (
                        <button type="button" onClick={onEditGoal} className="desktop-goal-label btn-ghost">
                          Goal: {log.calorieGoal.toLocaleString()} cal
                        </button>
                      )}
                      <button type="button" className="desktop-search-btn" aria-label="Search">
                        <span aria-hidden>⌕</span>
                      </button>
                    </div>
                  </header>

                  <DesktopCalorieRow consumed={totalCalories} goal={log.calorieGoal} />

                  {(dailyMacros.protein > 0 || dailyMacros.carbs > 0 || dailyMacros.fat > 0) && (
                    <div className="glass-card overview-macros-card mt-8 max-w-lg mx-auto w-full">
                      <p className="overview-macros-card__title">Today&apos;s macros</p>
                      <MacroBar macros={dailyMacros} />
                    </div>
                  )}

                  {warning && (
                    <div
                      className="rounded-xl px-4 py-3 text-body font-medium mt-6 max-w-lg mx-auto w-full"
                      style={{ background: "rgba(255, 179, 71, 0.12)", color: "var(--accent)", border: "1px solid rgba(255, 179, 71, 0.25)" }}
                    >
                      {warning}
                    </div>
                  )}

                  {error && (
                    <div
                      className="rounded-xl px-4 py-3 text-body font-medium mt-6 max-w-lg mx-auto w-full"
                      style={{ background: "var(--danger-soft)", color: "var(--secondary)", border: "1px solid rgba(255, 91, 91, 0.25)" }}
                    >
                      {error}
                    </div>
                  )}

                  <div className="mt-8 max-w-lg mx-auto w-full">
                    <QuickPrompts onSelect={onQuickPrompt} disabled={loading} />
                  </div>
                </>
              )}

              {desktopNav === "journal" && (
                <>
                  <header className="desktop-header" style={{ marginBottom: 24 }}>
                    <div>
                      <h1 className="text-headline" style={{ color: "var(--text)", margin: 0 }}>
                        Journal
                      </h1>
                      <p style={{ margin: "8px 0 0", fontSize: 16, color: "#bdb4d6" }}>
                        {entryCount === 0 ? "Nothing logged yet today." : `${entryCount} entries today`}
                      </p>
                    </div>
                    <div className="desktop-header-actions">
                      {entryCount > 0 && (
                        <button type="button" onClick={onClearToday} className="btn-ghost danger">
                          Clear all
                        </button>
                      )}
                      <button type="button" className="btn-ghost !p-2" aria-label="Filter">
                        <IconFilter />
                      </button>
                    </div>
                  </header>
                  <div className="desktop-journal-scroll">
                    <EntryList entries={log.entries} onRemove={onRemoveEntry} />
                  </div>
                </>
              )}

              {desktopNav === "insights" && (
                <div className="max-w-2xl">
                  <header className="desktop-header">
                    <div>
                      <h1 className="text-headline" style={{ color: "var(--text)", margin: 0 }}>
                        Insights
                      </h1>
                      <p style={{ margin: "8px 0 0", fontSize: 16, color: "#bdb4d6" }}>
                        How your day is tracking.
                      </p>
                    </div>
                  </header>
                  <InsightsPanel
                    totalCalories={totalCalories}
                    goal={log.calorieGoal}
                    entryCount={entryCount}
                    macros={dailyMacros}
                    onOpenJournal={onOpenJournal}
                  />
                </div>
              )}

              {desktopNav === "history" && (
                <div className="desktop-placeholder">
                  <p className="text-title font-bold" style={{ color: "var(--text)" }}>
                    History
                  </p>
                  <p className="mt-2 text-body">Past days will show up here soon.</p>
                </div>
              )}

              {desktopNav === "settings" && (
                <div className="max-w-md">
                  <header className="desktop-header">
                    <div>
                      <h1 className="text-headline" style={{ color: "var(--text)", margin: 0 }}>
                        Settings
                      </h1>
                    </div>
                  </header>
                  <div className="glass-card p-6">
                    <p className="text-body font-bold" style={{ color: "var(--text)", margin: 0 }}>
                      Daily calorie goal
                    </p>
                    <div className="flex items-center gap-3 mt-4">
                      <input
                        type="number"
                        value={goalInput}
                        onChange={(e) => onGoalInputChange(e.target.value)}
                        className="input-modern flex-1 !rounded-xl"
                        min={500}
                        max={9999}
                      />
                      <button type="button" onClick={onSaveGoal} className="btn-primary !min-h-12">
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {showFoodBar && (
              <DesktopFoodBar
                ref={foodInputRef}
                value={textInput}
                onChange={onTextChange}
                onSubmit={onSubmit}
                loading={loading}
                onListeningChange={onListeningChange}
              />
            )}
      </div>
    </div>
  );
}
