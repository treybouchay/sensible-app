import type { Macros } from "@/lib/types";
import { formatMacroGram, hasMacros } from "@/lib/types";
import {
  IconMacroCarbs,
  IconMacroFat,
  IconMacroFiber,
  IconMacroProtein,
  IconMacroSodium,
  IconMacroSugar,
} from "./Icons";
import type { ComponentType } from "react";

interface MacroBarProps {
  macros: Macros;
  compact?: boolean;
}

type MacroItem = {
  label: string;
  value: string;
  className: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
};

function MacroPill({ item }: { item: MacroItem }) {
  const { Icon } = item;
  return (
    <span className={`macro-pill ${item.className}`}>
      <span className="macro-pill__icon" aria-hidden>
        <Icon size={14} />
      </span>
      {item.label} {item.value}g
    </span>
  );
}

export function MacroBar({ macros, compact }: MacroBarProps) {
  if (!hasMacros(macros)) return null;

  const items: MacroItem[] = [
    { label: "Protein", value: formatMacroGram(macros.protein), className: "macro-pill--protein", Icon: IconMacroProtein },
    { label: "Carbs", value: formatMacroGram(macros.carbs), className: "macro-pill--carbs", Icon: IconMacroCarbs },
    { label: "Fat", value: formatMacroGram(macros.fat), className: "macro-pill--fat", Icon: IconMacroFat },
  ];

  return (
    <div className={`macro-bar ${compact ? "macro-bar--compact" : ""}`}>
      {items.map((m) => (
        <MacroPill key={m.label} item={m} />
      ))}
      {(macros.fiber ?? 0) > 0 && (
        <MacroPill
          item={{
            label: "Fiber",
            value: formatMacroGram(macros.fiber!),
            className: "macro-pill--fiber",
            Icon: IconMacroFiber,
          }}
        />
      )}
      {(macros.sugar ?? 0) > 0 && (
        <MacroPill
          item={{
            label: "Sugar",
            value: formatMacroGram(macros.sugar!),
            className: "macro-pill--sugar",
            Icon: IconMacroSugar,
          }}
        />
      )}
    </div>
  );
}

export function JournalMacroBar({ macros }: { macros: Macros }) {
  if (!hasMacros(macros)) return null;

  const items: MacroItem[] = [
    { label: "Protein", value: formatMacroGram(macros.protein), className: "journal-macro-pill--protein", Icon: IconMacroProtein },
    { label: "Carbs", value: formatMacroGram(macros.carbs), className: "journal-macro-pill--carbs", Icon: IconMacroCarbs },
    { label: "Fat", value: formatMacroGram(macros.fat), className: "journal-macro-pill--fat", Icon: IconMacroFat },
  ];

  return (
    <div className="journal-macro-bar">
      {items.map((m) => (
        <span key={m.label} className={`journal-macro-pill ${m.className}`}>
          <span className="journal-macro-pill__icon" aria-hidden>
            <m.Icon size={13} />
          </span>
          {m.label} {m.value}g
        </span>
      ))}
      {(macros.sugar ?? 0) > 0 && (
        <span className="journal-macro-pill journal-macro-pill--sugar">
          <span className="journal-macro-pill__icon" aria-hidden>
            <IconMacroSugar size={13} />
          </span>
          Sugar {formatMacroGram(macros.sugar!)}g
        </span>
      )}
      {(macros.fiber ?? 0) > 0 && (
        <span className="journal-macro-pill journal-macro-pill--fiber">
          <span className="journal-macro-pill__icon" aria-hidden>
            <IconMacroFiber size={13} />
          </span>
          Fiber {formatMacroGram(macros.fiber!)}g
        </span>
      )}
    </div>
  );
}

type MacroCell = {
  label: string;
  value: string;
  unit: string;
  className: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
};

function buildMacroCells(macros: Macros): { core: MacroCell[]; extras: MacroCell[] } {
  const core: MacroCell[] = [
    { label: "Protein", value: formatMacroGram(macros.protein), unit: "g", className: "journal-macro-cell--protein", Icon: IconMacroProtein },
    { label: "Carbs", value: formatMacroGram(macros.carbs), unit: "g", className: "journal-macro-cell--carbs", Icon: IconMacroCarbs },
    { label: "Fat", value: formatMacroGram(macros.fat), unit: "g", className: "journal-macro-cell--fat", Icon: IconMacroFat },
  ];

  const extras: MacroCell[] = [];
  if ((macros.sodium ?? 0) > 0) {
    extras.push({
      label: "Sodium",
      value: String(Math.round(macros.sodium!)),
      unit: "mg",
      className: "journal-macro-cell--muted",
      Icon: IconMacroSodium,
    });
  }
  if ((macros.sugar ?? 0) > 0) {
    extras.push({
      label: "Sugar",
      value: formatMacroGram(macros.sugar!),
      unit: "g",
      className: "journal-macro-cell--sugar",
      Icon: IconMacroSugar,
    });
  }
  if ((macros.fiber ?? 0) > 0) {
    extras.push({
      label: "Fiber",
      value: formatMacroGram(macros.fiber!),
      unit: "g",
      className: "journal-macro-cell--fiber",
      Icon: IconMacroFiber,
    });
  }

  return { core, extras };
}

export function JournalMacroGrid({ macros }: MacroDetailProps) {
  if (!hasMacros(macros)) return null;

  const { core, extras } = buildMacroCells(macros);

  return (
    <div className="journal-macro-grid">
      <div className="journal-macro-grid__core">
        {core.map((cell) => (
          <div key={cell.label} className={`journal-macro-cell ${cell.className}`}>
            <span className="journal-macro-cell__icon" aria-hidden>
              <cell.Icon size={13} />
            </span>
            <span className="journal-macro-cell__label">{cell.label}</span>
            <span className="journal-macro-cell__value">
              {cell.value}
              <span className="journal-macro-cell__unit">{cell.unit}</span>
            </span>
          </div>
        ))}
      </div>
      {extras.length > 0 && (
        <div className="journal-macro-grid__extras">
          {extras.map((cell) => (
            <span key={cell.label} className={`journal-macro-mini ${cell.className}`}>
              <span className="journal-macro-mini__icon" aria-hidden>
                <cell.Icon size={11} />
              </span>
              {cell.label} {cell.value}
              {cell.unit}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** @deprecated Use JournalMacroGrid */
export function JournalMacroDetail({ macros }: MacroDetailProps) {
  return <JournalMacroGrid macros={macros} />;
}

interface MacroDetailProps {
  macros: Macros;
}

export function MacroDetail({ macros }: MacroDetailProps) {
  if (!hasMacros(macros)) return null;

  const rows = [
    { label: "Protein", value: `${formatMacroGram(macros.protein)}g`, color: "#8b5cf6" },
    { label: "Carbs", value: `${formatMacroGram(macros.carbs)}g`, color: "#ffb347" },
    { label: "Fat", value: `${formatMacroGram(macros.fat)}g`, color: "#ff8a8a" },
  ];

  return (
    <div className="mt-3 space-y-2">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between text-caption">
          <span className="flex items-center gap-2" style={{ color: "var(--text-secondary)" }}>
            <span className="h-2 w-2 rounded-full" style={{ background: row.color }} />
            {row.label}
          </span>
          <span className="font-semibold tabular-nums" style={{ color: "var(--text)" }}>
            {row.value}
          </span>
        </div>
      ))}
      <div className="flex flex-wrap gap-3 pt-1 text-caption" style={{ color: "var(--text-muted)" }}>
        {(macros.fiber ?? 0) > 0 && <span>Fiber {formatMacroGram(macros.fiber!)}g</span>}
        {(macros.sugar ?? 0) > 0 && <span>Sugar {formatMacroGram(macros.sugar!)}g</span>}
        {(macros.sodium ?? 0) > 0 && <span>Sodium {Math.round(macros.sodium!)}mg</span>}
      </div>
    </div>
  );
}
