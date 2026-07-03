import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Voice in Chrome needs an OpenAI API key, or open this page in Safari on Mac (free, works offline).",
      },
      { status: 503 }
    );
  }

  try {
    const form = await request.formData();
    const audio = form.get("audio");

    if (!audio || !(audio instanceof Blob)) {
      return NextResponse.json({ error: "No audio received" }, { status: 400 });
    }

    const body = new FormData();
    body.append("file", audio, "recording.webm");
    body.append("model", "whisper-1");
    body.append("language", "en");

    const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
      body,
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Whisper error:", detail);
      return NextResponse.json(
        { error: "Transcription service unavailable. Try Safari on Mac." },
        { status: 502 }
      );
    }

    const data = (await res.json()) as { text?: string };
    return NextResponse.json({ text: data.text ?? "" });
  } catch (e) {
    console.error("Transcribe error:", e);
    return NextResponse.json(
      { error: "Transcription failed. Try Safari on Mac." },
      { status: 500 }
    );
  }
}
