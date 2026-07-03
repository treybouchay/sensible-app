"use client";

import { createContext, useContext } from "react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import type { SpeechError } from "@/lib/voice-recorder";

interface VoiceRecorderContextValue {
  recording: boolean;
  interim: string;
  error: SpeechError | null;
  engineHint: string | null;
  startListening: () => void;
  clearError: () => void;
}

const VoiceRecorderContext = createContext<VoiceRecorderContextValue | null>(null);

export function VoiceRecorderProvider({
  children,
  onTranscript,
}: {
  children: React.ReactNode;
  onTranscript: (text: string) => void;
}) {
  const voice = useSpeechRecognition(onTranscript);

  return (
    <VoiceRecorderContext.Provider value={voice}>
      {children}
    </VoiceRecorderContext.Provider>
  );
}

export function useVoiceRecorderContext(): VoiceRecorderContextValue {
  const ctx = useContext(VoiceRecorderContext);
  if (!ctx) {
    throw new Error("useVoiceRecorderContext must be used within VoiceRecorderProvider");
  }
  return ctx;
}
