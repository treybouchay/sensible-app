"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  getSpeechRecognitionCtor,
  isSafariBrowser,
  mapSpeechError,
  type SpeechRecognitionInstance,
} from "@/lib/voice-recorder";

function useIsMobile() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const ua = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      const touch = window.matchMedia("(pointer: coarse)").matches;
      const narrow = window.innerWidth < 768;
      setMobile(ua || (touch && narrow));
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return mobile;
}

export function useDesktopSpeech(onText: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recRef = useRef<SpeechRecognitionInstance | null>(null);
  const onTextRef = useRef(onText);
  onTextRef.current = onText;

  const toggle = useCallback(() => {
    const active = recRef.current;

    if (active) {
      try {
        active.stop();
      } catch {
        recRef.current = null;
        setListening(false);
      }
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setError(
        isSafariBrowser()
          ? "Speech not available in this browser."
          : "For voice on Mac, use Safari. Or type your food below."
      );
      return;
    }

    setError(null);

    const recognition = new Ctor();
    recRef.current = recognition;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    let committed = "";
    let partial = "";

    const pushText = () => {
      const text = (committed + (partial ? ` ${partial}` : "")).trim();
      if (text) onTextRef.current(text);
    };

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      let nextInterim = "";
      let nextFinal = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const chunk = result[0]?.transcript ?? "";
        if (result.isFinal) nextFinal += chunk;
        else nextInterim += chunk;
      }

      if (nextFinal) {
        committed += nextFinal;
        partial = "";
      } else if (nextInterim) {
        partial = nextInterim;
      }
      pushText();
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted") return;
      setError(mapSpeechError(event.error).message);
    };

    recognition.onend = () => {
      recRef.current = null;
      setListening(false);
      pushText();
    };

    flushSync(() => setListening(true));

    try {
      recognition.start();
    } catch {
      recRef.current = null;
      setListening(false);
      setError("Couldn't start mic. Allow microphone access and try again.");
    }
  }, []);

  return { listening, error, toggle, clearError: () => setError(null) };
}

export function useIsMobileDevice() {
  return useIsMobile();
}
