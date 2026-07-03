import type { DailyLog, FoodEntry } from "./types";

const STORAGE_KEY = "sensible-app-daily-log";
const GOAL_KEY = "sensible-app-calorie-goal";
const DEFAULT_GOAL = 2000;

function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getCalorieGoal(): number {
  if (typeof window === "undefined") return DEFAULT_GOAL;
  const stored = localStorage.getItem(GOAL_KEY);
  return stored ? parseInt(stored, 10) : DEFAULT_GOAL;
}

export function setCalorieGoal(goal: number): void {
  localStorage.setItem(GOAL_KEY, String(goal));
}

export function loadDailyLog(): DailyLog {
  const date = todayKey();
  if (typeof window === "undefined") {
    return { date, calorieGoal: DEFAULT_GOAL, entries: [] };
  }

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { date, calorieGoal: getCalorieGoal(), entries: [] };
  }

  try {
    const log = JSON.parse(raw) as DailyLog;
    if (log.date !== date) {
      const utcDate = new Date().toISOString().slice(0, 10);
      if (log.date === utcDate) {
        const migrated = { ...log, date };
        saveDailyLog(migrated);
        return { ...migrated, calorieGoal: getCalorieGoal() };
      }
      return { date, calorieGoal: getCalorieGoal(), entries: [] };
    }
    return { ...log, calorieGoal: getCalorieGoal() };
  } catch {
    return { date, calorieGoal: getCalorieGoal(), entries: [] };
  }
}

export function saveDailyLog(log: DailyLog): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
}

export function addEntry(entry: FoodEntry): DailyLog {
  const log = loadDailyLog();
  const updated = {
    ...log,
    entries: [entry, ...log.entries],
  };
  saveDailyLog(updated);
  return updated;
}

export function removeEntry(entryId: string): DailyLog {
  const log = loadDailyLog();
  const updated = {
    ...log,
    entries: log.entries.filter((e) => e.id !== entryId),
  };
  saveDailyLog(updated);
  return updated;
}

export function clearToday(): DailyLog {
  const log = loadDailyLog();
  const updated = { ...log, entries: [] };
  saveDailyLog(updated);
  return updated;
}
