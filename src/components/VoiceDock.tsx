"use client";

import { useEffect, useRef } from "react";
import { useVoiceRecorderContext } from "@/context/VoiceRecorderContext";

export function VoiceDock() {
  const { recording, interim, error, engineHint, startListening } = useVoiceRecorderContext();
  const micRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const node = micRef.current;
    if (!node) return;

    const onNativeClick = (event: MouseEvent) => {
      event.preventDefault();
      startListening();
    };

    node.addEventListener("click", onNativeClick);
    return () => node.removeEventListener("click", onNativeClick);
  }, [startListening]);

  const label = recording
    ? interim || "Recording… tap to stop"
    : "Tap mic to start recording";

  return (
    <div className="voice-dock">
      {engineHint && !recording && !error && (
        <div
          className="mb-2 rounded-xl px-4 py-3 text-sm"
          style={{ background: "#eef2ff", color: "#4338ca" }}
        >
          {engineHint}
        </div>
      )}

      {error && (
        <div
          className="mb-2 rounded-xl px-4 py-3 text-sm font-medium"
          style={{ background: "var(--danger-soft)", color: "var(--danger)" }}
          role="alert"
        >
          {error.message}
        </div>
      )}

      <div
        className="voice-dock-card flex items-center gap-3 rounded-2xl p-2 pl-4"
        style={{
          background: recording
            ? "linear-gradient(135deg, #dc2626, #ef4444)"
            : "var(--surface-solid)",
          border: recording ? "none" : "1px solid var(--border-strong)",
          boxShadow: recording ? "0 8px 32px rgba(220,38,38,0.3)" : "var(--shadow)",
        }}
      >
        <div className="min-w-0 flex-1">
          {recording ? (
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white animate-pulse" />
              <div className="flex items-end gap-0.5 h-5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="wave-bar" />
                ))}
              </div>
              <p className="truncate text-sm font-semibold text-white">{label}</p>
            </div>
          ) : (
            <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
              {label}
            </p>
          )}
        </div>

        <button
          ref={micRef}
          type="button"
          className="voice-mic-btn flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-white"
          style={{
            background: recording
              ? "rgba(255,255,255,0.25)"
              : "linear-gradient(135deg, var(--accent), var(--accent-2))",
            border: "none",
            boxShadow: recording ? "none" : "0 4px 14px rgba(99, 102, 241, 0.4)",
            cursor: "pointer",
            touchAction: "manipulation",
          }}
          aria-label={recording ? "Stop recording" : "Start recording"}
          aria-pressed={recording}
        >
          {recording ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
