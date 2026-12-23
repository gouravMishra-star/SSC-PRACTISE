import { NextResponse } from "next/server";
import { gradeSubmission } from "@/lib/questionBank";
import type { SubmitRequest } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SubmitRequest;
    const result = gradeSubmission(body);
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    console.error("Failed to grade submission:", error);
    return NextResponse.json(
      { error: "Unable to process submission. Please try again." },
      { status: 400 }
    );
  }
}
