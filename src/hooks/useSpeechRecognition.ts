"use client";

import { useCallback, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  getSpeechRecognitionCtor,
  isSafariBrowser,
  mapSpeechError,
  type SpeechError,
  type SpeechRecognitionInstance,
} from "@/lib/voice-recorder";

type Engine = "safari-speech" | "media-record";

function pickEngine(): Engine {
  if (isSafariBrowser() && getSpeechRecognitionCtor()) return "safari-speech";
  return "media-record";
}

export function useSpeechRecognition(onResult: (text: string) => void) {
  const [recording, setRecording] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState<SpeechError | null>(null);
  const [engine] = useState<Engine>(() =>
    typeof window !== "undefined" ? pickEngine() : "media-record"
  );

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const userStoppedRef = useRef(false);
  const finishedRef = useRef(false);
  const recordingRef = useRef(false);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;
  recordingRef.current = recording;

  const cleanupMedia = useCallback(() => {
    mediaRecorderRef.current = null;
    mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    mediaStreamRef.current = null;
    audioChunksRef.current = [];
  }, []);

  const finish = useCallback(
    (text: string | null, err: SpeechError | null) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      recognitionRef.current = null;
      cleanupMedia();
      setRecording(false);
      setInterim("");
      if (text) {
        setError(null);
        onResultRef.current(text);
      } else if (err) {
        setError(err);
      } else if (!userStoppedRef.current) {
        setError(mapSpeechError("no-speech"));
      }
    },
    [cleanupMedia]
  );

  const transcribeBlob = useCallback(async (blob: Blob) => {
    const form = new FormData();
    form.append("audio", blob, "recording.webm");

    const res = await fetch("/api/transcribe", {
      method: "POST",
      body: form,
    });

    const data = (await res.json()) as { text?: string; error?: string };

    if (!res.ok) {
      finish(
        null,
        {
          code: "network",
          message:
            data.error ??
            "Transcription failed. On Mac, open this page in Safari for reliable voice input.",
        }
      );
      return;
    }

    finish(data.text?.trim() || null, null);
  }, [finish]);

  const startMediaRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];

      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : "audio/webm";

      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        cleanupMedia();
        if (blob.size > 0) {
          setInterim("Transcribing…");
          void transcribeBlob(blob);
        } else {
          finish(null, userStoppedRef.current ? null : mapSpeechError("no-speech"));
        }
      };

      recorder.onerror = () => {
        finish(null, {
          code: "unknown",
          message: "Recording failed. Try Safari on Mac.",
        });
      };

      recorder.start();
      setRecording(true);
      setInterim("Recording… tap to stop");
    } catch {
      finish(null, {
        code: "permission-denied",
        message: "Microphone blocked. Allow mic access and try again.",
      });
    }
  }, [cleanupMedia, finish, transcribeBlob]);

  const stopMediaRecording = useCallback(() => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== "inactive") {
      rec.stop();
    } else {
      finish(null, null);
    }
  }, [finish]);

  const startSafariSpeech = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setError({
        code: "not-supported",
        message: "Voice not supported in this browser.",
      });
      return;
    }

    flushSync(() => setRecording(true));

    const recognition = new Ctor();
    recognitionRef.current = recognition;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    let transcript = "";
    let partial = "";

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0]?.transcript ?? "";
        if (result.isFinal) transcript += text;
        else partial = text;
      }
      setInterim(transcript || partial);
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted") return;
      userStoppedRef.current = true;
      finish(null, mapSpeechError(event.error));
    };

    recognition.onend = () => {
      window.setTimeout(() => {
        finish((transcript || partial).trim() || null, null);
      }, 0);
    };

    try {
      recognition.start();
    } catch {
      finish(null, {
        code: "start-failed",
        message: "Couldn't start mic. Try again.",
      });
    }
  }, [finish]);

  const startListening = useCallback(() => {
    if (recordingRef.current) {
      userStoppedRef.current = true;
      if (engine === "safari-speech") {
        try {
          recognitionRef.current?.stop();
        } catch {
          finish(null, null);
        }
      } else {
        stopMediaRecording();
      }
      return;
    }

    setError(null);
    setInterim("");
    userStoppedRef.current = false;
    finishedRef.current = false;

    if (engine === "safari-speech") {
      startSafariSpeech();
    } else {
      void startMediaRecording();
    }
  }, [engine, startSafariSpeech, startMediaRecording, stopMediaRecording, finish]);

  const clearError = useCallback(() => setError(null), []);

  const engineHint =
    engine === "safari-speech"
      ? null
      : "Chrome: voice is recorded locally, then transcribed. Safari on Mac is fastest.";

  return {
    recording,
    interim,
    error,
    engineHint,
    startListening,
    clearError,
  };
}
