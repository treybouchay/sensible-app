"use client";

import { IconChart, IconHome, IconMic } from "./Icons";

interface BottomNavProps {
  active: "today" | "insights";
  onToday: () => void;
  onInsights: () => void;
  onMic: () => void;
  listening?: boolean;
  disabled?: boolean;
}

export function BottomNav({ active, onToday, onInsights, onMic, listening, disabled }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <div className="bottom-nav-inner">
        <button type="button" className={`nav-item ${active === "today" ? "active" : ""}`} onClick={onToday}>
          <IconHome size={22} />
          Today
        </button>

        <button
          type="button"
          className={`mic-fab ${listening ? "listening" : ""}`}
          onClick={onMic}
          disabled={disabled}
          aria-label={listening ? "Stop listening" : "Tap to speak"}
        >
          <IconMic size={28} />
        </button>

        <button type="button" className={`nav-item ${active === "insights" ? "active" : ""}`} onClick={onInsights}>
          <IconChart size={22} />
          Insights
        </button>
      </div>
    </nav>
  );
}
