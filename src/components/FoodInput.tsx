"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";
import { useDesktopSpeech, useIsMobileDevice } from "@/hooks/useDesktopSpeech";
import { IconMic } from "./Icons";

export interface FoodInputHandle {
  focus: () => void;
  toggleMic: () => void;
}

interface FoodInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (text: string) => void;
  loading?: boolean;
  onListeningChange?: (listening: boolean) => void;
  compact?: boolean;
}

export const FoodInput = forwardRef<FoodInputHandle, FoodInputProps>(function FoodInput(
  { value, onChange, onSubmit, loading, onListeningChange, compact },
  ref
) {
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const isMobile = useIsMobileDevice();

  const applyText = useCallback(
    (text: string) => {
      onChange(text);
    },
    [onChange]
  );

  const { listening, error: voiceError, toggle: toggleMic } = useDesktopSpeech(applyText);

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

  if (compact) {
    return (
      <form className="input-pill" onSubmit={submit}>
        <button
          type="button"
          onClick={() => {
            if (!isMobile) toggleMic();
            else fieldRef.current?.focus();
          }}
          disabled={loading}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
          style={{ background: listening ? "var(--secondary)" : "rgba(139, 92, 246, 0.2)", color: listening ? "#fff" : "var(--primary)" }}
          aria-label="Speak"
        >
          <IconMic size={20} />
        </button>
        <textarea
          ref={fieldRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Click to speak or type your food…"
          className="flex-1 min-h-[40px] max-h-[80px] resize-none border-0 bg-transparent py-2 text-body outline-none"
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
          <div className="flex items-end gap-0.5 h-6 pr-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="wave-bar" />
            ))}
          </div>
        )}
        <button type="submit" disabled={loading} className="btn-primary !min-h-10 !px-4 !text-sm shrink-0">
          {loading ? "…" : "Add"}
        </button>
      </form>
    );
  }

  return (
    <div className="mt-4 space-y-3">
      <textarea
        ref={fieldRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. two eggs and toast for breakfast"
        className={`input-modern food-input min-h-[88px] resize-none ${listening ? "ring-2 ring-[var(--secondary)]" : ""}`}
        rows={3}
        disabled={loading}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
      />

      {voiceError && (
        <p className="text-caption font-medium" style={{ color: "var(--secondary)" }}>
          {voiceError}
        </p>
      )}

      {isMobile ? (
        <button type="button" onClick={() => fieldRef.current?.focus()} disabled={loading} className="btn-secondary w-full">
          <IconMic size={20} />
          Open keyboard mic
        </button>
      ) : (
        <button
          type="button"
          onClick={toggleMic}
          disabled={loading}
          className={`btn-primary w-full ${listening ? "!bg-gradient-to-r !from-[#ff5b5b] !to-[#ff6a00]" : ""}`}
          aria-pressed={listening}
        >
          <IconMic size={22} />
          {listening ? "Listening… click to stop" : "Click to speak"}
        </button>
      )}

      <button type="button" onClick={() => submit()} disabled={loading} className="btn-primary w-full">
        {loading ? "Adding…" : "Add food"}
      </button>
    </div>
  );
});
