"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  Grid2x2,
  Send,
  X,
} from "lucide-react";
import type { Language, MarkingScheme, OptionKey, PublicQuestion } from "@/lib/types";
import { formatDuration, formatMathText } from "@/lib/mathFormat";
import { getTopicLabel } from "@/lib/uiCopy";
import { FrequencyTable } from "./FrequencyTable";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { QuestionDiagram } from "./QuestionDiagram";

const OPTION_KEYS: OptionKey[] = ["A", "B", "C", "D"];

interface TestScreenProps {
  questions: PublicQuestion[];
  currentIndex: number;
  answers: Record<string, OptionKey | undefined>;
  markedIds: string[];
  language: Language;
  markingScheme: MarkingScheme;
  timedMode: boolean;
  timerMinutes: number;
  elapsedSec: number;
  isSubmitting: boolean;
  submitError: string | null;
  onLanguageChange: (lang: Language) => void;
  onSelectOption: (questionId: string, option: OptionKey) => void;
  onClearOption: (questionId: string) => void;
  onToggleMark: (questionId: string) => void;
  onNavigate: (index: number) => void;
  onSubmit: () => void;
  onExit: () => void;
}

export function TestScreen({
  questions,
  currentIndex,
  answers,
  markedIds,
  language,
  markingScheme,
  timedMode,
  timerMinutes,
  elapsedSec,
  isSubmitting,
  submitError,
  onLanguageChange,
  onSelectOption,
  onClearOption,
  onToggleMark,
  onNavigate,
  onSubmit,
  onExit,
}: TestScreenProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isHi = language === "hi";
  const currentQ = questions[currentIndex];
  const markedSet = new Set(markedIds);

  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const unansweredCount = questions.length - answeredCount;
  const markedCount = markedIds.filter((id) => questions.some((q) => q.id === id)).length;

  const totalAllowedSec = timerMinutes * 60;
  const remainingSec = Math.max(0, totalAllowedSec - elapsedSec);
  const isLowTime = timedMode && remainingSec <= 120;

  // Keyboard shortcuts during test (A/B/C/D or 1/2/3/4, arrows, M, X/Backspace, Escape)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (paletteOpen) setPaletteOpen(false);
        else if (confirmOpen && !isSubmitting) setConfirmOpen(false);
        return;
      }
      if (confirmOpen || paletteOpen || isSubmitting) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === "a" || key === "1") onSelectOption(currentQ.id, "A");
      else if (key === "b" || key === "2") onSelectOption(currentQ.id, "B");
      else if (key === "c" || key === "3") onSelectOption(currentQ.id, "C");
      else if (key === "d" || key === "4") onSelectOption(currentQ.id, "D");
      else if (key === "arrowright") {
        e.preventDefault();
        if (currentIndex < questions.length - 1) onNavigate(currentIndex + 1);
      } else if (key === "arrowleft") {
        e.preventDefault();
        if (currentIndex > 0) onNavigate(currentIndex - 1);
      } else if (key === "m") {
        onToggleMark(currentQ.id);
      } else if (key === "x" || key === "backspace") {
        e.preventDefault();
        onClearOption(currentQ.id);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [
    confirmOpen,
    paletteOpen,
    currentIndex,
    currentQ.id,
    isSubmitting,
    onClearOption,
    onNavigate,
    onSelectOption,
    onToggleMark,
    questions.length,
  ]);

  const selectedOption = answers[currentQ.id];
  const isCurrentMarked = markedSet.has(currentQ.id);
  const progressPct = ((currentIndex + 1) / questions.length) * 100;

  const getPaletteStatusClass = (qId: string, idx: number) => {
    const hasAns = Boolean(answers[qId]);
    const isMk = markedSet.has(qId);
    const isCurr = idx === currentIndex;

    let base = "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200";
    if (hasAns && isMk) {
      base = "bg-violet-600 text-white border-violet-700 hover:bg-violet-700";
    } else if (hasAns) {
      base = "bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700";
    } else if (isMk) {
      base = "bg-amber-500 text-white border-amber-600 hover:bg-amber-600";
    }

    return isCurr ? `${base} ring-2 ring-indigo-600 ring-offset-2` : base;
  };

  const renderPaletteContent = () => (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 pb-3">
        <h3 className="text-sm font-bold text-slate-900">
          {isHi ? "प्रश्न पैलेट" : "Question Palette"}
        </h3>
        <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="h-3 w-3 rounded bg-emerald-600" />
            <span>
              {isHi ? "उत्तरित" : "Answered"} ({answeredCount})
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="h-3 w-3 rounded bg-slate-200" />
            <span>
              {isHi ? "शेष" : "Unanswered"} ({unansweredCount})
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="h-3 w-3 rounded bg-amber-500" />
            <span>
              {isHi ? "समीक्षा" : "Marked"} ({markedCount})
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="h-3 w-3 rounded bg-violet-600" />
            <span>{isHi ? "उत्तर + समीक्षा" : "Ans + Marked"}</span>
          </div>
        </div>
      </div>

      <div className="thin-scroll mt-4 grid min-h-0 flex-1 grid-cols-5 content-start gap-2 overflow-y-auto pr-1 lg:max-h-[52vh]">
        {questions.map((q, idx) => (
          <button
            key={q.id}
            type="button"
            onClick={() => {
              onNavigate(idx);
              setPaletteOpen(false);
            }}
            className={`cursor-pointer flex h-9 items-center justify-center rounded-lg border text-xs font-bold transition-all tabular-nums ${getPaletteStatusClass(
              q.id,
              idx
            )}`}
            title={`${q.number} · ${q.topic}`}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      <div className="mt-auto space-y-2 border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={() => {
            setPaletteOpen(false);
            setConfirmOpen(true);
          }}
          disabled={isSubmitting}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {isHi ? "टेस्ट सबमिट करें" : "Submit Test"}
        </button>
        <button
          type="button"
          onClick={onExit}
          className="w-full cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50"
        >
          {isHi ? "सेटअप पर वापस जाएँ" : "Back to Setup"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white tabular-nums">
              {currentIndex + 1}
            </span>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-xs font-bold text-slate-900 sm:text-sm">
                <span className="hidden sm:inline">{isHi ? "प्रश्न " : "Question "}</span>
                {currentIndex + 1} / {questions.length}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <div className="hidden md:block">
              <LanguageSwitcher value={language} onChange={onLanguageChange} compact />
            </div>

            <div
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-bold tabular-nums sm:gap-1.5 sm:px-2.5 ${
                isLowTime
                  ? "animate-pulse border-rose-300 bg-rose-50 text-rose-700"
                  : "border-slate-200 bg-slate-50 text-slate-800"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {timedMode ? formatDuration(remainingSec) : formatDuration(elapsedSec)}
            </div>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 lg:hidden"
              aria-label="Open question palette"
            >
              <Grid2x2 className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              disabled={isSubmitting}
              className="cursor-pointer rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 sm:px-4"
            >
              {isHi ? "सबमिट" : "Submit"}
            </button>
          </div>
        </div>

        {/* Thin Progress Line */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-4">
        {/* Question Card */}
        <main className="flex min-w-0 flex-col lg:col-span-3">
          {/* Visible error banner if auto-submit fails outside modal */}
          {submitError && !confirmOpen && (
            <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
              <span>{submitError}</span>
              <button
                type="button"
                onClick={onSubmit}
                disabled={isSubmitting}
                className="shrink-0 cursor-pointer rounded-lg bg-rose-600 px-3 py-1 font-semibold text-white hover:bg-rose-700"
              >
                {isHi ? "पुनः प्रयास" : "Retry"}
              </button>
            </div>
          )}

          {/* Mobile language switcher */}
          <div className="mb-3 flex items-center justify-between md:hidden">
            <LanguageSwitcher value={language} onChange={onLanguageChange} compact />
            <span className="text-[11px] font-medium text-slate-500">
              {markingScheme === "ssc" ? "+3 / -1" : "+1 / 0"}
            </span>
          </div>

          <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8">
            {/* Badges row */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                  {currentQ.number}
                </span>
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                  {currentQ.subTopic ?? getTopicLabel(currentQ.topic, language)}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                  {currentQ.exam}
                </span>
                {!currentQ.question_hi && language !== "en" && (
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 ring-1 ring-amber-200/80">
                    English only
                  </span>
                )}
              </div>
              <div className="hidden text-xs font-medium text-slate-500 sm:block">
                {markingScheme === "ssc"
                  ? isHi
                    ? "+3 सही · -1 गलत"
                    : "+3 Correct · -1 Wrong"
                  : isHi
                    ? "+1 सही · कोई ऋणात्मक अंक नहीं"
                    : "+1 Correct · No negative"}
              </div>
            </div>

            {/* Neutral OCR Warning (if applicable) */}
            {currentQ.ocrNoteDuringTest && (
              <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  {language === "hi"
                    ? currentQ.ocrNoteDuringTest.hi
                    : currentQ.ocrNoteDuringTest.en}
                </span>
              </div>
            )}

            {/* Question Text */}
            <div className="space-y-3 break-words">
              {(language === "en" || language === "both" || !currentQ.question_hi) && (
                <p className="text-base leading-relaxed font-medium text-slate-900 sm:text-lg">
                  {formatMathText(currentQ.question_en)}
                </p>
              )}

              {language === "both" && currentQ.question_hi && (
                <div className="h-px w-full bg-slate-100" />
              )}

              {(language === "hi" || language === "both") && currentQ.question_hi && (
                <p
                  className={`lang-hi font-medium ${
                    language === "both"
                      ? "text-[15px] text-slate-700 sm:text-base"
                      : "text-base text-slate-900 sm:text-lg"
                  }`}
                >
                  {formatMathText(currentQ.question_hi)}
                </p>
              )}
            </div>

            {/* Optional Table (e.g., Q18) */}
            {currentQ.table && (
              <FrequencyTable table={currentQ.table} language={language} />
            )}

            {currentQ.diagrams && currentQ.diagrams.length > 0 && (
              <QuestionDiagram diagrams={currentQ.diagrams} />
            )}

            {/* Options Grid */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {OPTION_KEYS.map((key) => {
                const isSelected = selectedOption === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectOption(currentQ.id, key)}
                    className={`group flex cursor-pointer items-center gap-3.5 rounded-xl border-2 p-4 text-left transition-all ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/70 shadow-sm"
                        : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                        isSelected
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-100 text-slate-700 group-hover:bg-indigo-100 group-hover:text-indigo-700"
                      }`}
                    >
                      {key}
                    </span>
                    <span
                      className={`min-w-0 break-words text-sm font-medium sm:text-base ${
                        isSelected ? "text-indigo-950" : "text-slate-800"
                      }`}
                    >
                      {formatMathText(currentQ.options[key])}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Subtle keyboard shortcut hint */}
            <div className="mt-6 hidden items-center gap-4 border-t border-slate-100 pt-4 text-[11px] text-slate-400 sm:flex">
              <span>
                <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-slate-600">
                  A–D
                </kbd>{" "}
                {isHi ? "विकल्प चुनें" : "Select option"}
              </span>
              <span>
                <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-slate-600">
                  ← →
                </kbd>{" "}
                {isHi ? "आगे/पीछे" : "Navigate"}
              </span>
              <span>
                <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-slate-600">
                  M
                </kbd>{" "}
                {isHi ? "समीक्षा चिह्न" : "Mark review"}
              </span>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleMark(currentQ.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                  isCurrentMarked
                    ? "border-amber-400 bg-amber-50 text-amber-800"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Flag className={`h-3.5 w-3.5 ${isCurrentMarked ? "fill-amber-500 text-amber-600" : ""}`} />
                {isCurrentMarked
                  ? isHi
                    ? "चिह्नित"
                    : "Marked"
                  : isHi
                    ? "समीक्षा हेतु"
                    : "Mark Review"}
              </button>

              <button
                type="button"
                disabled={!selectedOption}
                onClick={() => onClearOption(currentQ.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Eraser className="h-3.5 w-3.5" />
                {isHi ? "साफ़ करें" : "Clear"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => onNavigate(currentIndex - 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                {isHi ? "पिछला" : "Prev"}
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => onNavigate(currentIndex + 1)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  {isHi ? "अगला" : "Next"}
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
                >
                  <Send className="h-3.5 w-3.5" />
                  {isHi ? "समाप्त व सबमिट" : "Finish & Submit"}
                </button>
              )}
            </div>
          </div>
        </main>

        {/* Desktop Sidebar Palette */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            {renderPaletteContent()}
          </div>
        </aside>
      </div>

      {/* Mobile Slide-Over Palette */}
      {paletteOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setPaletteOpen(false)}
          />
          <div className="relative flex h-full w-80 max-w-[85vw] flex-col bg-white p-5 shadow-xl">
            <button
              type="button"
              onClick={() => setPaletteOpen(false)}
              className="absolute right-4 top-4 cursor-pointer rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              aria-label="Close palette"
            >
              <X className="h-5 w-5" />
            </button>
            {renderPaletteContent()}
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={() => !isSubmitting && setConfirmOpen(false)}
          />
          <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900">
              {isHi ? "क्या आप टेस्ट सबमिट करना चाहते हैं?" : "Submit your practice test?"}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {isHi
                ? "सबमिट करने के बाद सभी उत्तर, विश्लेषण और विस्तृत हल खुल जाएँगे।"
                : "Your responses will be graded on the server to unlock answers, step-by-step solutions, and mistake analysis."}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-emerald-50 p-3">
                <div className="text-xl font-bold text-emerald-700 tabular-nums">
                  {answeredCount}
                </div>
                <div className="text-xs font-medium text-emerald-800">
                  {isHi ? "उत्तरित" : "Answered"}
                </div>
              </div>
              <div className="rounded-xl bg-slate-100 p-3">
                <div className="text-xl font-bold text-slate-700 tabular-nums">
                  {unansweredCount}
                </div>
                <div className="text-xs font-medium text-slate-600">
                  {isHi ? "छोड़े गए" : "Skipped"}
                </div>
              </div>
              <div className="rounded-xl bg-amber-50 p-3">
                <div className="text-xl font-bold text-amber-700 tabular-nums">
                  {markedCount}
                </div>
                <div className="text-xs font-medium text-amber-800">
                  {isHi ? "चिह्नित" : "Marked"}
                </div>
              </div>
            </div>

            {submitError && (
              <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {submitError}
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setConfirmOpen(false)}
                className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {isHi ? "वापस जाएँ" : "Keep Practicing"}
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={onSubmit}
                className="cursor-pointer rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
              >
                {isSubmitting
                  ? isHi
                    ? "जाँच हो रही है..."
                    : "Grading..."
                  : isHi
                    ? "सबमिट व विश्लेषण देखें"
                    : "Submit & View Analysis"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
