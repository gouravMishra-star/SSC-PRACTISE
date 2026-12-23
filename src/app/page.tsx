import { PracticeApp } from "@/components/PracticeApp";
import { getPublicQuiz } from "@/lib/questionBank";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const practise01 = getPublicQuiz("practise01");
  const practise02 = getPublicQuiz("practise02");
  const combinedMeta = getPublicQuiz("combined").meta;

  return (
    <PracticeApp
      initialQuizzes={{
        practise01,
        practise02,
      }}
      combinedMeta={combinedMeta}
    />
  );
}
