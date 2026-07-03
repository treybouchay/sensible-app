"use client";

import { useEffect, useRef } from "react";
import { useVoiceRecorderContext } from "@/context/VoiceRecorderContext";

export function InlineMicButton() {
  const { recording, error, startListening } = useVoiceRecorderContext();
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

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        ref={micRef}
        type="button"
        title={recording ? "Stop recording" : "Record voice"}
        className="voice-mic-btn flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl"
        style={{
          background: recording ? "#dc2626" : "var(--accent-soft)",
          border: recording ? "none" : "1.5px solid var(--accent)",
          color: recording ? "#fff" : "var(--accent)",
          cursor: "pointer",
          touchAction: "manipulation",
        }}
        aria-label={recording ? "Stop recording" : "Record voice"}
        aria-pressed={recording}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {recording ? (
            <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none" />
          ) : (
            <path d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
          )}
        </svg>
      </button>
      {error && (
        <p className="max-w-[220px] text-right text-xs font-medium" style={{ color: "var(--danger)" }}>
          {error.message}
        </p>
      )}
    </div>
  );
}
