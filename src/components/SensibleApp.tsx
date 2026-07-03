"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BottomNav } from "./BottomNav";
import { CalorieProgress } from "./CalorieProgress";
import { DesktopShell } from "./desktop/DesktopShell";
import type { DesktopNav } from "./desktop/DesktopSidebar";
import { EntryList } from "./EntryList";
import { FoodInput, type FoodInputHandle } from "./FoodInput";
import { IconFilter, IconJournal, IconChevronRight, IconTarget } from "./Icons";
import { InsightsPanel } from "./InsightsPanel";
import { MacroBar } from "./MacroBar";
import { OfflineBanner } from "./OfflineBanner";
import { QuickPrompts } from "./QuickPrompts";
import {
  addEntry,
  clearToday,
  getCalorieGoal,
  loadDailyLog,
  removeEntry,
  setCalorieGoal,
} from "@/lib/storage";
import type { DailyLog, FoodEntry, ParseFoodResponse } from "@/lib/types";
import { sumMacros } from "@/lib/types";

type SubTab = "overview" | "journal";
type MainTab = "today" | "insights";

function emptyLog(): DailyLog {
  return { date: "", calorieGoal: 2000, entries: [] };
}

function createEntryId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function SensibleApp() {
  const [log, setLog] = useState<DailyLog>(emptyLog);
  const [mainTab, setMainTab] = useState<MainTab>("today");
  const [subTab, setSubTab] = useState<SubTab>("overview");
  const [desktopNav, setDesktopNav] = useState<DesktopNav>("today");
  const [textInput, setTextInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState("2000");
  const [listening, setListening] = useState(false);
  const mobileFoodInputRef = useRef<FoodInputHandle>(null);
  const desktopFoodInputRef = useRef<FoodInputHandle>(null);
  const mobileMainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setLog(loadDailyLog());
    setGoalInput(String(getCalorieGoal()));

    const onStorage = (e: StorageEvent) => {
      if (e.key === "sensible-app-daily-log" || e.key === null) {
        setLog(loadDailyLog());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const totalCalories = log.entries.reduce((sum, e) => sum + e.totalCalories, 0);
  const dailyMacros = sumMacros(log.entries.flatMap((e) => e.items));

  const processTranscript = useCallback(async (transcript: string) => {
    const text = (transcript ?? "").trim();
    if (!text) return;
    setLoading(true);
    setError(null);
    setWarning(null);

    try {
      const res = await fetch("/api/parse-food", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: text }),
      });

      const result: ParseFoodResponse = await res.json();

      if (!res.ok) {
        const message = typeof (result as { error?: string }).error === "string"
          ? (result as { error: string }).error
          : "Failed to parse food";
        setError(message);
        return;
      }

      if (!result.items?.length) {
        const unmatched = result.unmatched ?? [];
        const hint = result.warning
          ? result.warning
          : unmatched.length
            ? `Couldn't find: ${unmatched.join(", ")}`
            : "Couldn't identify any foods. Try a brand + product name.";
        setError(hint);
        return;
      }

      if (result.warning) setWarning(result.warning);

      const entry: FoodEntry = {
        id: createEntryId(),
        transcript: text,
        meal: result.meal,
        items: result.items,
        totalCalories: result.totalCalories,
        totalMacros: result.totalMacros ?? sumMacros(result.items),
        source: result.source,
        loggedAt: new Date().toISOString(),
      };

      setLog(addEntry(entry));
      setTextInput("");
      setMainTab("today");
      setSubTab("journal");
      setDesktopNav("journal");
      window.scrollTo(0, 0);
    } catch (err) {
      console.error("processTranscript failed:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleGoalSave = () => {
    const goal = parseInt(goalInput, 10);
    if (goal > 0 && goal < 10000) {
      setCalorieGoal(goal);
      setLog((prev) => (prev ? { ...prev, calorieGoal: goal } : prev));
      setEditingGoal(false);
    }
  };

  const handleMic = () => {
    setMainTab("today");
    setSubTab("overview");
    setDesktopNav("today");
    const useDesktopInput =
      typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches;
    if (useDesktopInput) desktopFoodInputRef.current?.toggleMic();
    else mobileFoodInputRef.current?.toggleMic();
  };

  const handleFoodSubmit = useCallback(
    (transcript: string) => {
      void processTranscript(transcript);
    },
    [processTranscript]
  );

  const scrollMobileMainToTop = useCallback(() => {
    window.scrollTo(0, 0);
    mobileMainRef.current?.scrollTo(0, 0);
  }, []);

  const openJournal = () => {
    setMainTab("today");
    setSubTab("journal");
    setDesktopNav("journal");
    scrollMobileMainToTop();
  };

  const openOverview = () => {
    setMainTab("today");
    setSubTab("overview");
    setDesktopNav("today");
    scrollMobileMainToTop();
  };

  const handleDesktopNavigate = (nav: DesktopNav) => {
    setDesktopNav(nav);
    if (nav === "today") {
      setMainTab("today");
      setSubTab("overview");
      scrollMobileMainToTop();
    } else if (nav === "journal") {
      setMainTab("today");
      setSubTab("journal");
      scrollMobileMainToTop();
    } else if (nav === "insights") {
      setMainTab("insights");
    }
  };

  const todayShort = new Date().toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  const entryCount = log.entries.length;
  const navPad = "calc(var(--nav-height) + env(safe-area-inset-bottom, 0px) + 16px)";

  return (
    <>
      <OfflineBanner />

      {(error || warning) && (
        <div
          role="alert"
          className="app-status-banner"
          style={{
            background: error ? "var(--danger-soft)" : "rgba(255, 179, 71, 0.15)",
            color: error ? "var(--secondary)" : "var(--accent)",
            borderBottom: error
              ? "1px solid rgba(255, 91, 91, 0.25)"
              : "1px solid rgba(255, 179, 71, 0.25)",
          }}
        >
          {error ?? warning}
        </div>
      )}

      <div className="app-bg" />

      <div className="layout-mobile" style={{ paddingBottom: navPad }}>
        <header className="mobile-header">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white gradient-primary"
                aria-hidden
              >
                T
              </div>
              <div>
                <h1 className="text-title font-bold leading-tight" style={{ color: "var(--text)" }}>
                  Sensible
                </h1>
                <p className="text-caption font-medium" style={{ color: "var(--text-muted)" }}>
                  {todayShort}
                </p>
              </div>
            </div>

            {editingGoal ? (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  className="input-modern w-24 !min-h-10 !rounded-xl !py-0 text-center text-sm font-bold"
                  min={500}
                  max={9999}
                />
                <button type="button" onClick={handleGoalSave} className="btn-primary !min-h-10 !px-3 !text-sm">
                  Save
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setEditingGoal(true)} className="btn-secondary !min-h-10 !text-xs gap-1.5">
                <IconTarget size={14} />
                Goal: {log.calorieGoal.toLocaleString()}
              </button>
            )}
          </div>

          {mainTab === "today" && (
            <div className="tab-bar mt-5">
              <button
                type="button"
                className={`tab-btn ${subTab === "overview" ? "active" : ""}`}
                onClick={openOverview}
              >
                Overview
              </button>
              <button
                type="button"
                className={`tab-btn ${subTab === "journal" ? "active" : ""}`}
                onClick={openJournal}
              >
                Journal{entryCount > 0 && ` (${entryCount})`}
              </button>
            </div>
          )}
        </header>

        <main className="mobile-main" ref={mobileMainRef}>
          {mainTab === "insights" && (
            <>
              <h2 className="text-title font-bold" style={{ color: "var(--text)", margin: 0 }}>
                Insights
              </h2>
              <InsightsPanel
              totalCalories={totalCalories}
              goal={log.calorieGoal}
              entryCount={entryCount}
              macros={dailyMacros}
              onOpenJournal={openJournal}
            />
            </>
          )}

          {mainTab === "today" && (
            <div className="mobile-food-input-slot">
              <FoodInput
                ref={mobileFoodInputRef}
                compact
                value={textInput}
                onChange={setTextInput}
                onSubmit={handleFoodSubmit}
                loading={loading}
                onListeningChange={setListening}
              />
            </div>
          )}

          {mainTab === "today" && subTab === "overview" && (
            <div className="overview-page">
              <CalorieProgress consumed={totalCalories} goal={log.calorieGoal} />

              <button
                type="button"
                onClick={openJournal}
                className="mobile-journal-link overview-journal-card animate-fade-up"
                style={{ animationDelay: "0.03s" }}
              >
                <span className="overview-journal-card__icon-tl" aria-hidden>
                  <IconJournal size={20} />
                </span>
                <div className="overview-journal-card__content">
                  <p className="overview-journal-card__title">Today&apos;s journal</p>
                  <p className="overview-journal-card__subtitle">
                    {entryCount === 0
                      ? "No entries yet — tap to view"
                      : `${entryCount} ${entryCount === 1 ? "entry" : "entries"} logged`}
                  </p>
                </div>
                <span className="overview-journal-card__chevron-bl" aria-hidden>
                  <IconChevronRight size={18} />
                </span>
              </button>

              {(dailyMacros.protein > 0 || dailyMacros.carbs > 0 || dailyMacros.fat > 0) && (
                <div className="glass-card overview-macros-card animate-fade-up" style={{ animationDelay: "0.05s" }}>
                  <p className="overview-macros-card__title">Today&apos;s macros</p>
                  <MacroBar macros={dailyMacros} />
                </div>
              )}

              <QuickPrompts onSelect={processTranscript} disabled={loading} />

              <div
                className="mobile-promo-card overview-promo-card animate-fade-up"
                style={{ animationDelay: "0.15s" }}
              >
                <p className="text-body font-bold gradient-text">
                  Calorie tracking that listens
                </p>
                <p className="mt-2 text-caption leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  No typing. No scanning. Just talk — Sensible knows brands, macros, and portions.
                </p>
              </div>
            </div>
          )}

          {mainTab === "today" && subTab === "journal" && (
            <div className="mobile-journal-panel">
              <div className="mobile-journal-header">
                <div className="min-w-0">
                  <h2 className="text-title font-bold" style={{ color: "var(--text)", margin: 0 }}>
                    Journal
                  </h2>
                  <p className="text-caption mt-1" style={{ color: "var(--text-secondary)", margin: 0 }}>
                    {entryCount === 0
                      ? "Nothing logged yet today."
                      : `${entryCount} ${entryCount === 1 ? "entry" : "entries"} today`}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {entryCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm("Clear all food logged today?")) setLog(clearToday());
                      }}
                      className="btn-ghost danger"
                      style={{ fontSize: 14 }}
                    >
                      Clear all
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn-ghost !p-2"
                    style={{ color: "var(--text-muted)" }}
                    aria-label="Filter entries"
                  >
                    <IconFilter />
                  </button>
                </div>
              </div>
              <EntryList entries={log.entries} onRemove={(id) => setLog(removeEntry(id))} />
            </div>
          )}

          {mainTab === "today" && warning && (
            <div
              className="rounded-xl px-4 py-3 text-body font-medium animate-fade-up"
              style={{ background: "rgba(255, 179, 71, 0.12)", color: "var(--accent)", border: "1px solid rgba(255, 179, 71, 0.25)" }}
            >
              {warning}
            </div>
          )}

          {mainTab === "today" && error && (
            <div
              className="rounded-xl px-4 py-3 text-body font-medium animate-fade-up"
              style={{ background: "var(--danger-soft)", color: "var(--secondary)", border: "1px solid rgba(255, 91, 91, 0.25)" }}
            >
              {error}
            </div>
          )}
        </main>

        <BottomNav
          active={mainTab}
          onToday={() => {
            setMainTab("today");
            setSubTab("overview");
            setDesktopNav("today");
            scrollMobileMainToTop();
          }}
          onInsights={() => setMainTab("insights")}
          onMic={handleMic}
          listening={listening}
          disabled={loading}
        />
      </div>

      <DesktopShell
        log={log}
        desktopNav={desktopNav}
        onNavigate={handleDesktopNavigate}
        totalCalories={totalCalories}
        dailyMacros={dailyMacros}
        entryCount={entryCount}
        textInput={textInput}
        onTextChange={setTextInput}
        onSubmit={handleFoodSubmit}
        onRemoveEntry={(id) => setLog(removeEntry(id))}
        onClearToday={() => {
          if (confirm("Clear all food logged today?")) setLog(clearToday());
        }}
        loading={loading}
        error={error}
        warning={warning}
        onListeningChange={setListening}
        foodInputRef={desktopFoodInputRef}
        editingGoal={editingGoal}
        goalInput={goalInput}
        onGoalInputChange={setGoalInput}
        onEditGoal={() => setEditingGoal(true)}
        onSaveGoal={handleGoalSave}
        onOpenJournal={openJournal}
        onQuickPrompt={processTranscript}
      />
    </>
  );
}
