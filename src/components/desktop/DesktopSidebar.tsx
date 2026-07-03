"use client";

import type { ReactNode } from "react";
import {
  IconHistory,
  IconHome,
  IconInsights,
  IconJournal,
  IconSettings,
} from "../Icons";

export type DesktopNav = "today" | "journal" | "insights" | "history" | "settings";

interface DesktopSidebarProps {
  active: DesktopNav;
  onNavigate: (nav: DesktopNav) => void;
  entryCount: number;
}

const NAV_ITEMS: { id: DesktopNav; label: string; icon: ReactNode }[] = [
  { id: "today", label: "Today", icon: <IconHome size={18} /> },
  { id: "journal", label: "Journal", icon: <IconJournal size={18} /> },
  { id: "insights", label: "Insights", icon: <IconInsights size={18} /> },
  { id: "history", label: "History", icon: <IconHistory size={18} /> },
  { id: "settings", label: "Settings", icon: <IconSettings size={18} /> },
];

export function DesktopSidebar({ active, onNavigate, entryCount }: DesktopSidebarProps) {
  return (
    <aside className="desktop-sidebar">
      <div className="desktop-sidebar-logo gradient-primary" aria-hidden>
        S
      </div>

      <nav className="desktop-nav" aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`desktop-nav-item ${active === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="desktop-nav-dot" aria-hidden />
            {item.icon}
            {item.label}
            {item.id === "journal" && entryCount > 0 && (
              <span style={{ marginLeft: "auto", fontSize: 12, color: "var(--text-muted)" }}>
                {entryCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="desktop-sidebar-profile">
        <div className="desktop-profile-avatar" aria-hidden>
          T
        </div>
        <span style={{ fontSize: 13, color: "#bdb4d6" }}>Trevor X.</span>
      </div>
    </aside>
  );
}
