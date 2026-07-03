export type SpeechErrorCode =
  | "not-supported"
  | "permission-denied"
  | "no-speech"
  | "network"
  | "aborted"
  | "start-failed"
  | "unknown";

export interface SpeechError {
  code: SpeechErrorCode;
  message: string;
}

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResult {
  readonly length: number;
  readonly isFinal: boolean;
  [index: number]: SpeechRecognitionResultItem;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

export interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

export function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as Window & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** Safari on Mac/iOS uses on-device speech — works without Google servers */
export function isSafariBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}

export function isSpeechSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function mapSpeechError(code: string): SpeechError {
  const safari = isSafariBrowser();
  const map: Record<string, SpeechError> = {
    "not-allowed": {
      code: "permission-denied",
      message: "Microphone blocked. Allow mic in browser settings, then reload.",
    },
    "service-not-allowed": {
      code: "permission-denied",
      message: "Microphone access not allowed. Check site settings.",
    },
    "no-speech": {
      code: "no-speech",
      message: "No speech heard. Tap mic, speak clearly, then tap stop.",
    },
    network: {
      code: "network",
      message: safari
        ? "Voice connection failed. Check your internet and try again."
        : "Chrome sends voice to Google and needs a stable connection. Try Safari on Mac (works offline), or switch off hotspot/VPN.",
    },
    aborted: { code: "aborted", message: "Cancelled." },
  };
  return (
    map[code] ?? {
      code: "unknown",
      message: `Voice error (${code}). Try Safari on Mac.`,
    }
  );
}
