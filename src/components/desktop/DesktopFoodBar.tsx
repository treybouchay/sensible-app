"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";
import { useDesktopSpeech } from "@/hooks/useDesktopSpeech";
import type { FoodInputHandle } from "../FoodInput";

interface DesktopFoodBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (text: string) => void;
  loading?: boolean;
  onListeningChange?: (listening: boolean) => void;
}

export const DesktopFoodBar = forwardRef<FoodInputHandle, DesktopFoodBarProps>(
  function DesktopFoodBar({ value, onChange, onSubmit, loading, onListeningChange }, ref) {
    const fieldRef = useRef<HTMLTextAreaElement>(null);

    const applyText = useCallback(
      (text: string) => {
        onChange(text);
      },
      [onChange]
    );

    const { listening, toggle: toggleMic } = useDesktopSpeech(applyText);

    useImperativeHandle(ref, () => ({
      focus: () => fieldRef.current?.focus(),
      toggleMic,
    }));

    useEffect(() => {
      onListeningChange?.(listening);
    }, [listening, onListeningChange]);

    const submit = (e?: React.FormEvent) => {
      e?.preventDefault();
      if (loading) return;
      const trimmed = (fieldRef.current?.value ?? value).trim();
      if (!trimmed) return;
      onChange(trimmed);
      onSubmit(trimmed);
    };

    return (
      <div className="desktop-food-bar-wrap">
        <form className="desktop-food-bar" onSubmit={submit}>
          <button
            type="button"
            className="desktop-food-bar-mic gradient-primary"
            onClick={toggleMic}
            disabled={loading}
            aria-label={listening ? "Stop listening" : "Speak"}
            style={
              listening
                ? { background: "linear-gradient(135deg, #ff5b5b, #ff6a00)" }
                : undefined
            }
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <path d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
            </svg>
          </button>

          <textarea
            ref={fieldRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Click to speak or type your food..."
            className="desktop-food-bar-input"
            rows={1}
            disabled={loading}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
          />

          {listening && (
            <div className="desktop-food-bar-waves" aria-hidden>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="desktop-wave-bar" />
              ))}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary desktop-food-bar-add shrink-0">
            {loading ? "…" : "Add"}
          </button>
        </form>
      </div>
    );
  }
);
