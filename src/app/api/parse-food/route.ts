import { NextResponse } from "next/server";
import { parseFoodSmart } from "@/lib/parse-food-smart";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const transcript = typeof body.transcript === "string" ? body.transcript.trim() : "";

    if (!transcript) {
      return NextResponse.json({ error: "No transcript provided" }, { status: 400 });
    }

    const result = await parseFoodSmart(transcript);
    return NextResponse.json(result);
  } catch (e) {
    console.error("parse-food error:", e);
    return NextResponse.json({ error: "Failed to parse food" }, { status: 500 });
  }
}
