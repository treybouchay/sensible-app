interface DesktopCalorieRingProps {
  consumed: number;
  goal: number;
}

export function DesktopCalorieRing({ consumed, goal }: DesktopCalorieRingProps) {
  const remaining = Math.max(goal - consumed, 0);
  const over = consumed > goal;
  const pctUsed = Math.min((consumed / goal) * 100, 100);
  const pctLeft = Math.round(100 - pctUsed);
  const ringPct = over ? 100 : pctUsed;

  const size = 280;
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (ringPct / 100) * circumference;

  // Knob position at end of progress arc (starts at top, clockwise)
  const angleDeg = -90 + (ringPct / 100) * 360;
  const angleRad = (angleDeg * Math.PI) / 180;
  const knobX = size / 2 + radius * Math.cos(angleRad);
  const knobY = size / 2 + radius * Math.sin(angleRad);

  return (
    <div className="desktop-ring-wrap">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ display: "block", transform: "rotate(-90deg)" }}
        aria-hidden
      >
        <defs>
          <linearGradient id="desktopRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7b2ff7" />
            <stop offset="100%" stopColor="#ff6a00" />
          </linearGradient>
          <filter id="ringGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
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
          stroke="url(#desktopRingGradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          filter="url(#ringGlow)"
          style={{ transition: "stroke-dashoffset 0.7s ease-out" }}
        />
      </svg>

      {!over && ringPct > 0 && (
        <div
          className="desktop-ring-knob"
          style={{ left: knobX, top: knobY }}
          aria-hidden
        />
      )}

      <div className="desktop-ring-center">
        <p className="desktop-ring-label">{over ? "Over goal" : "Calories left"}</p>
        <p className="desktop-ring-value">
          {(over ? consumed - goal : remaining).toLocaleString()}
        </p>
        <p className="desktop-ring-sub">of {goal.toLocaleString()}</p>
        <p className="desktop-ring-pct">
          {over ? `${Math.round(pctUsed - 100)}% over` : `${pctLeft}% left`}
        </p>
      </div>
    </div>
  );
}

export function DesktopCalorieRow({ consumed, goal }: DesktopCalorieRingProps) {
  return (
    <div className="desktop-calorie-row">
      <div className="desktop-stat-card">
        <p className="desktop-stat-icon" aria-hidden>
          🔥
        </p>
        <p className="desktop-stat-label">Consumed</p>
        <p className="desktop-stat-value">{consumed.toLocaleString()}</p>
        <p className="desktop-stat-unit">cal</p>
      </div>

      <DesktopCalorieRing consumed={consumed} goal={goal} />

      <div className="desktop-stat-card">
        <p className="desktop-stat-icon" style={{ color: "#ffb347" }} aria-hidden>
          ◎
        </p>
        <p className="desktop-stat-label">Goal</p>
        <p className="desktop-stat-value">{goal.toLocaleString()}</p>
        <p className="desktop-stat-unit">cal</p>
      </div>
    </div>
  );
}
