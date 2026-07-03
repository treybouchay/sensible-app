import { IconFlame, IconTarget } from "./Icons";

interface CalorieProgressProps {
  consumed: number;
  goal: number;
}

export function CalorieProgress({ consumed, goal }: CalorieProgressProps) {
  const remaining = Math.max(goal - consumed, 0);
  const over = consumed > goal;
  const pctUsed = Math.min((consumed / goal) * 100, 100);
  const pctLeft = Math.round(100 - pctUsed);
  const ringPct = over ? 100 : pctUsed;

  const size = 200;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (ringPct / 100) * circumference;

  return (
    <div className="glass-card calorie-card-mobile p-6 animate-fade-up">
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          margin: "0 auto",
          flexShrink: 0,
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          style={{ display: "block", transform: "rotate(-90deg)" }}
          aria-hidden
        >
          <defs>
            <linearGradient id="calorieRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7b2ff7" />
              <stop offset="100%" stopColor="#ff6a00" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(36, 22, 63, 0.9)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#calorieRingGradient)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.7s ease-out" }}
          />
        </svg>

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: size,
            height: size,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 16px",
            pointerEvents: "none",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            {over ? "Over goal" : "Calories left"}
          </p>
          <p
            style={{
              margin: "4px 0 0",
              fontSize: 36,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.5px",
              color: over ? "var(--secondary)" : "var(--text)",
            }}
          >
            {(over ? consumed - goal : remaining).toLocaleString()}
          </p>
          <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--text-secondary)" }}>
            of {goal.toLocaleString()}
          </p>
          <p style={{ margin: "8px 0 0", fontSize: 12, fontWeight: 600, color: "var(--primary)" }}>
            {over ? `${Math.round(pctUsed - 100)}% over` : `${pctLeft}% left`}
          </p>
        </div>
      </div>

      <div className="mobile-stat-grid">
        <div className="mobile-stat-cell">
          <div className="mobile-stat-icon" style={{ color: "var(--accent)", display: "flex", justifyContent: "center" }} aria-hidden>
            <IconFlame size={20} />
          </div>
          <p className="mobile-stat-label">Consumed</p>
          <p className="mobile-stat-value">
            {consumed.toLocaleString()}
            <span className="mobile-stat-unit"> cal</span>
          </p>
        </div>

        <div className="mobile-stat-cell">
          <div className="mobile-stat-icon" style={{ color: "var(--primary)", display: "flex", justifyContent: "center" }} aria-hidden>
            <IconTarget size={20} />
          </div>
          <p className="mobile-stat-label">Goal</p>
          <p className="mobile-stat-value">
            {goal.toLocaleString()}
            <span className="mobile-stat-unit"> cal</span>
          </p>
        </div>
      </div>
    </div>
  );
}
