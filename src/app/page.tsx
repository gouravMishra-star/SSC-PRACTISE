import { PracticeApp } from "@/components/PracticeApp";
import { getPublicQuiz } from "@/lib/questionBank";
import { QUIZ_SET_IDS, type QuizResponse, type QuizSetId } from "@/lib/types";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const initialQuizzes = Object.fromEntries(
    QUIZ_SET_IDS.map((setId) => [setId, getPublicQuiz(setId)])
  ) as Record<QuizSetId, QuizResponse>;

  return <PracticeApp initialQuizzes={initialQuizzes} />;
}
