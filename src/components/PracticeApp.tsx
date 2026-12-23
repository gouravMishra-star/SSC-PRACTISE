"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  DocumentMeta,
  Language,
  OptionKey,
  PublicQuestion,
  QuizResponse,
  QuizSetId,
  SubmitRequest,
  SubmitResponse,
} from "@/lib/types";
import { SetupScreen, type TestConfig } from "./SetupScreen";
import { TestScreen } from "./TestScreen";
import { AnalysisScreen } from "./AnalysisScreen";

type ViewMode = "setup" | "testing" | "analysis";

const STORAGE_KEY_PREFIX = "ssc_maths_practice_session_v2_";
const LAST_RESULT_KEY_PREFIX = "ssc_maths_practice_last_result_v1_";

interface SavedSession {
  setId: QuizSetId;
  questionIds: string[];
  currentIndex: number;
  answers: Record<string, OptionKey | undefined>;
  markedIds: string[];
  elapsedSec: number;
  perQuestionTime: Record<string, number>;
  config: TestConfig;
}

function getStorageKey(setId: QuizSetId): string {
  return `${STORAGE_KEY_PREFIX}${setId}`;
}

function getLastResultKey(setId: QuizSetId): string {
  return `${LAST_RESULT_KEY_PREFIX}${setId}`;
}

function getLocalStorage(): Storage | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

function readSavedSession(setId: QuizSetId): SavedSession | null {
  const storage = getLocalStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(getStorageKey(setId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedSession;
    if (
      parsed.setId === setId &&
      Array.isArray(parsed.questionIds) &&
      parsed.questionIds.length > 0
    ) {
      return parsed;
    }
  } catch {
    // Ignore malformed storage
  }
  return null;
}

function readLastResult(setId: QuizSetId): SubmitResponse | null {
  const storage = getLocalStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(getLastResultKey(setId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SubmitResponse;
    if (parsed?.meta?.setId === setId && Array.isArray(parsed.reviews)) {
      return parsed;
    }
  } catch {
    // Ignore malformed storage
  }
  return null;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface PracticeAppProps {
  initialQuizzes: {
    practise01: QuizResponse;
    practise02: QuizResponse;
  };
  combinedMeta: DocumentMeta;
}

export function PracticeApp({ initialQuizzes, combinedMeta }: PracticeAppProps) {
  const quizzes = useMemo<Record<QuizSetId, QuizResponse>>(
    () => ({
      practise01: initialQuizzes.practise01,
      practise02: initialQuizzes.practise02,
      combined: {
        setId: "combined",
        meta: combinedMeta,
        questions: [
          ...initialQuizzes.practise01.questions.map((q) => ({
            ...q,
            number: `P1-${q.number}`,
          })),
          ...initialQuizzes.practise02.questions.map((q) => ({
            ...q,
            number: `P2-${q.number}`,
          })),
        ],
      },
    }),
    [initialQuizzes, combinedMeta]
  );

  const [activeSetId, setActiveSetId] = useState<QuizSetId>("practise01");
  const meta = quizzes[activeSetId].meta;
  const allQuestions = quizzes[activeSetId].questions;

  const [view, setView] = useState<ViewMode>("setup");
  const [config, setConfig] = useState<TestConfig>(() => ({
    language: "both",
    setMode: "all",
    selectedTopics: initialQuizzes.practise01.meta.topics.map((t) => t.name),
    markingScheme: "ssc",
    timedMode: false,
    timerMinutes: 60,
    shuffle: false,
  }));

  // Active test state (NO answers/solutions exist anywhere in client state)
  const [activeQuestions, setActiveQuestions] = useState<PublicQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey | undefined>>({});
  const [markedIds, setMarkedIds] = useState<string[]>([]);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [perQuestionTime, setPerQuestionTime] = useState<Record<string, number>>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmitResponse | null>(null);

  const [savedSession, setSavedSession] = useState<SavedSession | null>(null);
  const [lastResult, setLastResult] = useState<SubmitResponse | null>(null);
  const autoSubmittedRef = useRef(false);
  const currentQuestionIdRef = useRef<string | null>(null);

  useEffect(() => {
    currentQuestionIdRef.current = activeQuestions[currentIndex]?.id ?? null;
  }, [activeQuestions, currentIndex]);

  // Hydrate saved progress and last result from localStorage for the active set
  useEffect(() => {
    setSavedSession(readSavedSession(activeSetId));
    setLastResult(readLastResult(activeSetId));
  }, [activeSetId]);

  // Single stable interval while testing so rapid navigation never stalls the timer
  useEffect(() => {
    if (view !== "testing" || activeQuestions.length === 0) return;

    const interval = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      const currId = currentQuestionIdRef.current;
      if (currId) {
        setPerQuestionTime((prev) => ({
          ...prev,
          [currId]: (prev[currId] ?? 0) + 1,
        }));
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [view, activeQuestions.length]);

  // Persist active progress in localStorage (keyed by setId, zero answer key stored)
  useEffect(() => {
    if (view !== "testing" || activeQuestions.length === 0) return;
    const storage = getLocalStorage();
    if (!storage) return;
    try {
      const payload: SavedSession = {
        setId: activeSetId,
        questionIds: activeQuestions.map((q) => q.id),
        currentIndex,
        answers,
        markedIds,
        elapsedSec,
        perQuestionTime,
        config,
      };
      storage.setItem(getStorageKey(activeSetId), JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    activeSetId,
    view,
    activeQuestions,
    currentIndex,
    answers,
    markedIds,
    elapsedSec,
    perQuestionTime,
    config,
  ]);

  const handleSubmit = useCallback(async () => {
    if (isSubmitting || activeQuestions.length === 0) return;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload: SubmitRequest = {
        setId: activeSetId,
        questionIds: activeQuestions.map((q) => q.id),
        answers,
        markedIds,
        timeSpentSec: elapsedSec,
        markingScheme: config.markingScheme,
        perQuestionTime,
      };

      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let serverMsg = "";
        try {
          const errBody = (await res.json()) as { error?: string };
          serverMsg = errBody.error ?? "";
        } catch {
          // Non-JSON error response (e.g. HTML 500 page)
        }
        throw new Error(serverMsg || `HTTP ${res.status}`);
      }
      const graded = (await res.json()) as SubmitResponse;

      setResult(graded);
      setLastResult(graded);
      setView("analysis");
      setSavedSession(null);
      const storage = getLocalStorage();
      if (storage) {
        try {
          storage.removeItem(getStorageKey(activeSetId));
          storage.setItem(getLastResultKey(activeSetId), JSON.stringify(graded));
        } catch {
          // ignore storage quota errors
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      const msg = err instanceof Error ? err.message : "";
      setSubmitError(
        msg
          ? `Submission failed (${msg}). Please try again.`
          : "Submission failed. Please check the server and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [
    activeQuestions,
    activeSetId,
    answers,
    config.markingScheme,
    elapsedSec,
    isSubmitting,
    markedIds,
    perQuestionTime,
  ]);

  // Auto-submit when countdown hits 0 in timed mode
  useEffect(() => {
    if (
      view === "testing" &&
      config.timedMode &&
      elapsedSec >= config.timerMinutes * 60 &&
      !autoSubmittedRef.current
    ) {
      autoSubmittedRef.current = true;
      void handleSubmit();
    }
  }, [view, config.timedMode, config.timerMinutes, elapsedSec, handleSubmit]);

  const selectedPool = useMemo(() => {
    if (config.setMode === "topic") {
      return allQuestions.filter((q) => config.selectedTopics.includes(q.topic));
    }
    if (config.setMode === "10") return allQuestions.slice(0, 10);
    if (config.setMode === "20") return allQuestions.slice(0, 20);
    return allQuestions;
  }, [allQuestions, config.selectedTopics, config.setMode]);

  const beginSession = (questionsToRun: PublicQuestion[], nextConfig: TestConfig = config) => {
    const finalQuestions = nextConfig.shuffle ? shuffleArray(questionsToRun) : questionsToRun;
    autoSubmittedRef.current = false;
    setActiveQuestions(finalQuestions);
    setCurrentIndex(0);
    setAnswers({});
    setMarkedIds([]);
    setElapsedSec(0);
    setPerQuestionTime({});
    setSubmitError(null);
    setResult(null);
    setSavedSession(null);
    setView("testing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStartFromSetup = () => {
    let pool: PublicQuestion[];
    if (config.setMode === "topic") {
      pool = allQuestions.filter((q) => config.selectedTopics.includes(q.topic));
    } else if (config.setMode === "10") {
      const base = config.shuffle ? shuffleArray(allQuestions) : allQuestions;
      pool = base.slice(0, 10);
    } else if (config.setMode === "20") {
      const base = config.shuffle ? shuffleArray(allQuestions) : allQuestions;
      pool = base.slice(0, 20);
    } else {
      pool = allQuestions;
    }

    if (pool.length === 0) return;
    beginSession(pool, config);
  };

  const handleResumeSession = () => {
    if (!savedSession) return;
    const qMap = new Map(allQuestions.map((q) => [q.id, q]));
    const restored = savedSession.questionIds
      .map((id) => qMap.get(id))
      .filter((q): q is PublicQuestion => Boolean(q));

    if (restored.length === 0) return;
    autoSubmittedRef.current = false;
    setConfig(savedSession.config);
    setActiveQuestions(restored);
    setCurrentIndex(Math.min(savedSession.currentIndex, restored.length - 1));
    setAnswers(savedSession.answers ?? {});
    setMarkedIds(savedSession.markedIds ?? []);
    setElapsedSec(savedSession.elapsedSec ?? 0);
    setPerQuestionTime(savedSession.perQuestionTime ?? {});
    setSubmitError(null);
    setView("testing");
  };

  const handleDiscardSession = () => {
    setSavedSession(null);
    const storage = getLocalStorage();
    if (storage) {
      try {
        storage.removeItem(getStorageKey(activeSetId));
      } catch {
        // ignore
      }
    }
  };

  const handleViewLastResult = () => {
    if (!lastResult) return;
    setResult(lastResult);
    setView("analysis");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExitToSetup = () => {
    setSavedSession(readSavedSession(activeSetId));
    setLastResult(readLastResult(activeSetId));
    setView("setup");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectOption = useCallback((questionId: string, option: OptionKey) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  }, []);

  const handleClearOption = useCallback((questionId: string) => {
    setAnswers((prev) => {
      const copy = { ...prev };
      delete copy[questionId];
      return copy;
    });
  }, []);

  const handleToggleMark = useCallback((questionId: string) => {
    setMarkedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  }, []);

  const handleLanguageChange = useCallback((lang: Language) => {
    setConfig((prev) => ({ ...prev, language: lang }));
  }, []);

  const handleSelectSet = useCallback(
    (nextSetId: QuizSetId) => {
      if (nextSetId === activeSetId) return;
      const nextMeta = quizzes[nextSetId].meta;
      setActiveSetId(nextSetId);
      setConfig((prev) => ({
        ...prev,
        setMode: "all",
        selectedTopics: nextMeta.topics.map((t) => t.name),
        language: !nextMeta.hasHindi ? "en" : prev.language,
        timerMinutes: nextMeta.totalQuestions <= 20 ? 30 : 60,
      }));
    },
    [activeSetId, quizzes]
  );

  const handleRetryWrong = (wrongIds: string[]) => {
    const wrongSet = new Set(wrongIds);
    const pool = allQuestions.filter((q) => wrongSet.has(q.id));
    if (pool.length > 0) beginSession(pool, { ...config, timedMode: false });
  };

  const handleRetryAll = () => {
    beginSession(activeQuestions.length > 0 ? activeQuestions : allQuestions, config);
  };

  if (view === "testing" && activeQuestions.length > 0) {
    return (
      <TestScreen
        questions={activeQuestions}
        currentIndex={currentIndex}
        answers={answers}
        markedIds={markedIds}
        language={config.language}
        markingScheme={config.markingScheme}
        timedMode={config.timedMode}
        timerMinutes={config.timerMinutes}
        elapsedSec={elapsedSec}
        isSubmitting={isSubmitting}
        submitError={submitError}
        onLanguageChange={handleLanguageChange}
        onSelectOption={handleSelectOption}
        onClearOption={handleClearOption}
        onToggleMark={handleToggleMark}
        onNavigate={setCurrentIndex}
        onSubmit={handleSubmit}
        onExit={handleExitToSetup}
      />
    );
  }

  if (view === "analysis" && result) {
    return (
      <AnalysisScreen
        result={result}
        language={config.language}
        onLanguageChange={handleLanguageChange}
        onRetryWrong={handleRetryWrong}
        onRetryAll={handleRetryAll}
        onNewSetup={() => setView("setup")}
      />
    );
  }

  return (
    <SetupScreen
      meta={meta}
      config={config}
      activeSetId={activeSetId}
      onSelectSet={handleSelectSet}
      onChange={(next) => setConfig((prev) => ({ ...prev, ...next }))}
      selectedCount={selectedPool.length}
      onStart={handleStartFromSetup}
      hasSavedSession={Boolean(savedSession)}
      onResumeSession={handleResumeSession}
      onDiscardSession={handleDiscardSession}
      hasLastResult={Boolean(lastResult)}
      lastResultSummary={lastResult?.summary ?? null}
      onViewLastResult={handleViewLastResult}
    />
  );
}
