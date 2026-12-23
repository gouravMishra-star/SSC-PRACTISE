import { NextResponse } from "next/server";
import { getPublicQuiz } from "@/lib/questionBank";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const setParam = searchParams.get("set");
  const payload = getPublicQuiz(setParam);
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
