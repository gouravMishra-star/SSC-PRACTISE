"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  BookMarked,
  CheckCircle2,
  Clock,
  FileText,
  Flag,
  Lightbulb,
  MinusCircle,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from "lucide-react";
import type { Language, OptionKey, SubmitResponse, Topic } from "@/lib/types";
import { formatDuration, formatMathText } from "@/lib/mathFormat";
import { getTopicLabel } from "@/lib/uiCopy";
import { FrequencyTable } from "./FrequencyTable";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { QuestionDiagram } from "./QuestionDiagram";

type ReviewFilter = "all" | "wrong" | "skipped" | "correct" | "marked";
type AnalysisTab = "review" | "topics" | "formulas";

const OPTION_KEYS: OptionKey[] = ["A", "B", "C", "D"];

interface AnalysisScreenProps {
  result: SubmitResponse;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onRetryWrong: (questionIds: string[]) => void;
  onRetryAll: () => void;
  onNewSetup: () => void;
}

function ScoreDonut({
  correct,
  wrong,
  skipped,
  accuracy,
  isHi,
}: {
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  isHi: boolean;
}) {
  const total = Math.max(1, correct + wrong + skipped);
  const r = 46;
  const c = 2 * Math.PI * r;
  const correctLen = (correct / total) * c;
  const wrongLen = (wrong / total) * c;
  const skippedLen = (skipped / total) * c;

  return (
    <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#e2e8f0" strokeWidth="14" />
        {correct > 0 && (
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke="#059669"
            strokeWidth="14"
            strokeDasharray={`${correctLen} ${c}`}
            strokeDashoffset={0}
          />
        )}
        {wrong > 0 && (
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke="#e11d48"
            strokeWidth="14"
            strokeDasharray={`${wrongLen} ${c}`}
            strokeDashoffset={-correctLen}
          />
        )}
        {skipped > 0 && (
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="14"
            strokeDasharray={`${skippedLen} ${c}`}
            strokeDashoffset={-(correctLen + wrongLen)}
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-extrabold text-slate-900 tabular-nums">
          {accuracy}%
        </span>
        <span className="text-[11px] font-medium text-slate-500">
          {isHi ? "सटीकता" : "Accuracy"}
        </span>
      </div>
    </div>
  );
}

export function AnalysisScreen({
  result,
  language,
  onLanguageChange,
  onRetryWrong,
  onRetryAll,
  onNewSetup,
}: AnalysisScreenProps) {
  const { summary, topicStats, weakTopics, reviews, formulaSheet } = result;
  const isHi = language === "hi";

  const [tab, setTab] = useState<AnalysisTab>("review");
  const [filter, setFilter] = useState<ReviewFilter>(
    summary.wrong > 0 ? "wrong" : "all"
  );
  const [topicFilter, setTopicFilter] = useState<Topic | "all">("all");

  const wrongIds = useMemo(
    () => reviews.filter((r) => r.status === "wrong").map((r) => r.id),
    [reviews]
  );

  const uniqueTopics = useMemo(
    () => topicStats.map((t) => t.topic),
    [topicStats]
  );

  const filteredReviews = useMemo(() => {
    return reviews.filter((item) => {
      if (topicFilter !== "all" && item.topic !== topicFilter) return false;
      if (filter === "wrong") return item.status === "wrong";
      if (filter === "skipped") return item.status === "skipped";
      if (filter === "correct") return item.status === "correct";
      if (filter === "marked") return item.isMarked;
      return true;
    });
  }, [filter, reviews, topicFilter]);

  const filterCounts = useMemo(
    () => ({
      all: reviews.length,
      wrong: summary.wrong,
      skipped: summary.skipped,
      correct: summary.correct,
      marked: summary.marked,
    }),
    [reviews.length, summary]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Top Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {isHi ? "टेस्ट विश्लेषण एवं उत्तर कुंजी" : "Performance Analysis & Solutions"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {result.meta.series} · {result.meta.lecture} ·{" "}
            {summary.markingScheme === "ssc"
              ? "SSC CGL Mains (+3 / -1)"
              : isHi
                ? "सामान्य अंक (+1 / 0)"
                : "Standard (+1 / 0)"}
          </p>
        </div>

        <LanguageSwitcher value={language} onChange={onLanguageChange} />
      </div>

      {/* Summary Hero Card */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <ScoreDonut
              correct={summary.correct}
              wrong={summary.wrong}
              skipped={summary.skipped}
              accuracy={summary.accuracy}
              isHi={isHi}
            />

            <div className="space-y-2 text-center sm:text-left">
              <div className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                {isHi ? "आपका कुल स्कोर" : "Total Score"}
              </div>
              <div className="flex items-baseline justify-center gap-2 sm:justify-start">
                <span className="text-4xl font-extrabold text-slate-900 tabular-nums">
                  {summary.score}
                </span>
                <span className="text-lg font-medium text-slate-400 tabular-nums">
                  / {summary.maxScore}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 sm:justify-start">
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-medium tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  {isHi ? "कुल समय:" : "Time:"} {formatDuration(summary.timeSpentSec)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-medium tabular-nums">
                  {isHi ? "औसत/प्रश्न:" : "Avg/Attempt:"} {formatDuration(summary.avgTimePerAttemptSec)}
                </span>
              </div>
            </div>
          </div>

          {/* 4 Metric Tiles */}
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 md:w-auto">
            <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-4 py-3 text-center">
              <div className="text-2xl font-bold text-emerald-700 tabular-nums">
                {summary.correct}
              </div>
              <div className="text-xs font-medium text-emerald-800">
                {isHi ? "सही" : "Correct"}
              </div>
            </div>
            <div className="rounded-xl border border-rose-200/70 bg-rose-50/70 px-4 py-3 text-center">
              <div className="text-2xl font-bold text-rose-700 tabular-nums">
                {summary.wrong}
              </div>
              <div className="text-xs font-medium text-rose-800">
                {isHi ? "गलत" : "Wrong"}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
              <div className="text-2xl font-bold text-slate-700 tabular-nums">
                {summary.skipped}
              </div>
              <div className="text-xs font-medium text-slate-600">
                {isHi ? "छोड़े गए" : "Skipped"}
              </div>
            </div>
            <div className="rounded-xl border border-indigo-200/70 bg-indigo-50/70 px-4 py-3 text-center">
              <div className="text-2xl font-bold text-indigo-700 tabular-nums">
                {summary.percentage}%
              </div>
              <div className="text-xs font-medium text-indigo-800">
                {isHi ? "प्रतिशत" : "Score %"}
              </div>
            </div>
          </div>
        </div>

        {/* Weak Topics Insight Strip */}
        {weakTopics.length > 0 && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/80 p-4">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              {isHi
                ? "ध्यान देने योग्य विषय (जहाँ सबसे अधिक गलतियाँ हुईं):"
                : "Focus Areas — Topics needing revision:"}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {weakTopics.slice(0, 4).map((t) => (
                <button
                  key={t.topic}
                  type="button"
                  onClick={() => {
                    setTab("review");
                    setFilter("wrong");
                    setTopicFilter(t.topic);
                  }}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-white px-3 py-1 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100"
                >
                  <span>{getTopicLabel(t.topic, language)}</span>
                  <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 tabular-nums">
                    {t.wrong} {isHi ? "गलत" : "wrong"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
          {wrongIds.length > 0 && (
            <button
              type="button"
              onClick={() => onRetryWrong(wrongIds)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700"
            >
              <RotateCcw className="h-4 w-4" />
              {isHi
                ? `गलत प्रश्नों का पुनः अभ्यास (${wrongIds.length})`
                : `Practice Wrong Questions (${wrongIds.length})`}
            </button>
          )}
          <button
            type="button"
            onClick={onRetryAll}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4 text-slate-500" />
            {isHi ? "पूरा सेट दोबारा दें" : "Retry Full Set"}
          </button>
          <button
            type="button"
            onClick={onNewSetup}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <SlidersHorizontal className="h-4 w-4 text-slate-500" />
            {isHi ? "नया टेस्ट सेटअप" : "New Practice Setup"}
          </button>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="mb-5 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {(
          [
            {
              id: "review",
              icon: FileText,
              labelEn: "Answer & Mistake Review",
              labelHi: "उत्तर व गलती समीक्षा",
            },
            {
              id: "topics",
              icon: BarChart3,
              labelEn: "Topic Breakdown",
              labelHi: "विषयवार विश्लेषण",
            },
            {
              id: "formulas",
              icon: BookMarked,
              labelEn: "PDF Formula Sheet",
              labelHi: "सूत्र संग्रह (PDF)",
            },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                active
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon className="h-4 w-4" />
              {isHi ? item.labelHi : item.labelEn}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Detailed Answer & Mistake Review */}
      {tab === "review" && (
        <div className="space-y-5">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "wrong", labelEn: "Wrong", labelHi: "गलत", tone: "rose" },
                  { id: "skipped", labelEn: "Skipped", labelHi: "छोड़े गए", tone: "slate" },
                  { id: "correct", labelEn: "Correct", labelHi: "सही", tone: "emerald" },
                  { id: "marked", labelEn: "Marked", labelHi: "चिह्नित", tone: "amber" },
                  { id: "all", labelEn: "All", labelHi: "सभी", tone: "indigo" },
                ] as const
              ).map((f) => {
                const active = filter === f.id;
                const count = filterCounts[f.id];
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <span>{isHi ? f.labelHi : f.labelEn}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                        active ? "bg-white/20 text-white" : "bg-white text-slate-700"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="topic-filter" className="text-xs font-medium text-slate-500">
                {isHi ? "विषय:" : "Topic:"}
              </label>
              <select
                id="topic-filter"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value as Topic | "all")}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-indigo-500 focus:outline-none"
              >
                <option value="all">{isHi ? "सभी विषय" : "All Topics"}</option>
                {uniqueTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {getTopicLabel(topic, language)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredReviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-sm font-medium text-slate-600">
                {isHi
                  ? "इस फ़िल्टर में कोई प्रश्न नहीं मिला।"
                  : "No questions match the selected filter."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter("all");
                  setTopicFilter("all");
                }}
                className="mt-3 cursor-pointer text-xs font-semibold text-indigo-600 hover:underline"
              >
                {isHi ? "सभी प्रश्न दिखाएँ" : "Show all questions"}
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredReviews.map((q) => {
                const statusBadge =
                  q.status === "correct"
                    ? {
                        bg: "bg-emerald-50 text-emerald-800 border-emerald-200",
                        icon: CheckCircle2,
                        label: isHi ? "सही उत्तर" : "Correct",
                      }
                    : q.status === "wrong"
                      ? {
                          bg: "bg-rose-50 text-rose-800 border-rose-200",
                          icon: XCircle,
                          label: isHi ? "गलत उत्तर" : "Wrong",
                        }
                      : {
                          bg: "bg-slate-100 text-slate-700 border-slate-200",
                          icon: MinusCircle,
                          label: isHi ? "छोड़ा गया" : "Skipped",
                        };

                const StatusIcon = statusBadge.icon;

                return (
                  <article
                    key={q.id}
                    className={`rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${
                      q.status === "wrong"
                        ? "border-rose-200/90"
                        : q.status === "correct"
                          ? "border-emerald-200/80"
                          : "border-slate-200"
                    }`}
                  >
                    {/* Header Row */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                          {q.number}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusBadge.bg}`}
                        >
                          <StatusIcon className="h-3.5 w-3.5" />
                          {statusBadge.label}
                        </span>
                        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                          {q.subTopic ?? getTopicLabel(q.topic, language)}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                          {q.exam}
                        </span>
                        {q.isMarked && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 ring-1 ring-amber-200">
                            <Flag className="h-3 w-3 fill-amber-500 text-amber-600" />
                            {isHi ? "चिह्नित" : "Marked"}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs font-semibold tabular-nums">
                        {q.timeSpentSec > 0 && (
                          <span className="text-slate-500">
                            ⏱ {formatDuration(q.timeSpentSec)}
                          </span>
                        )}
                        <span
                          className={`rounded-md px-2 py-0.5 ${
                            q.marksAwarded > 0
                              ? "bg-emerald-100 text-emerald-800"
                              : q.marksAwarded < 0
                                ? "bg-rose-100 text-rose-800"
                                : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {q.marksAwarded > 0 ? `+${q.marksAwarded}` : q.marksAwarded}
                        </span>
                      </div>
                    </div>

                    {/* Question text */}
                    <div className="space-y-2 break-words">
                      {(language === "en" || language === "both" || !q.question_hi) && (
                        <p className="text-sm font-semibold leading-relaxed text-slate-900 sm:text-base">
                          {formatMathText(q.question_en)}
                        </p>
                      )}
                      {(language === "hi" || language === "both") && q.question_hi && (
                        <p
                          className={`lang-hi font-medium ${
                            language === "both"
                              ? "text-sm text-slate-700"
                              : "text-sm text-slate-900 sm:text-base"
                          }`}
                        >
                          {formatMathText(q.question_hi)}
                        </p>
                      )}
                    </div>

                    {q.table && <FrequencyTable table={q.table} language={language} />}
                    {q.diagrams && q.diagrams.length > 0 && (
                      <QuestionDiagram diagrams={q.diagrams} />
                    )}

                    {/* Options with Clear Comparison */}
                    <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {OPTION_KEYS.map((key) => {
                        const isCorrect = key === q.correctAnswer;
                        const isUserChoice = key === q.selectedAnswer;

                        let cardClass = "border-slate-200 bg-slate-50/40 text-slate-700";
                        let badgeClass = "bg-white text-slate-600 border border-slate-200";
                        let tag: string | null = null;

                        if (isCorrect) {
                          cardClass = "border-emerald-500 bg-emerald-50 text-emerald-950";
                          badgeClass = "bg-emerald-600 text-white";
                          tag = isUserChoice
                            ? isHi
                              ? "सही · आपका उत्तर"
                              : "Correct · Your pick"
                            : isHi
                              ? "सही उत्तर"
                              : "Correct answer";
                        } else if (isUserChoice && !isCorrect) {
                          cardClass = "border-rose-400 bg-rose-50 text-rose-950";
                          badgeClass = "bg-rose-600 text-white";
                          tag = isHi ? "आपका उत्तर" : "Your answer";
                        }

                        return (
                          <div
                            key={key}
                            className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-2.5 text-sm ${cardClass}`}
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${badgeClass}`}
                              >
                                {key}
                              </span>
                              <span className="break-words font-medium">
                                {formatMathText(q.options[key])}
                              </span>
                            </div>
                            {tag && (
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                  isCorrect
                                    ? "bg-emerald-600/15 text-emerald-800"
                                    : "bg-rose-600/15 text-rose-800"
                                }`}
                              >
                                {tag}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Diagnostic Callout: Why Wrong / Common Mistake (shown when provided) */}
                    {(q.commonMistakeEn || q.commonMistakeHi) && (
                      <div
                        className={`mt-4 rounded-xl border p-4 ${
                          q.status === "wrong"
                            ? "border-rose-200 bg-rose-50/70"
                            : q.status === "skipped"
                              ? "border-amber-200 bg-amber-50/70"
                              : "border-sky-200/80 bg-sky-50/60"
                        }`}
                      >
                        <div
                          className={`mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase ${
                            q.status === "wrong"
                              ? "text-rose-800"
                              : q.status === "skipped"
                                ? "text-amber-800"
                                : "text-sky-800"
                          }`}
                        >
                          <Lightbulb className="h-3.5 w-3.5" />
                          {q.status === "wrong"
                            ? isHi
                              ? "गलती कहाँ हुई? (सामान्य जाल)"
                              : "What Likely Went Wrong / Common Mistake"
                            : q.status === "skipped"
                              ? isHi
                                ? "मुख्य बिंदु / ध्यान रखें"
                                : "Key Trap to Watch Out For"
                              : isHi
                                ? "त्वरित जाँच / सामान्य जाल"
                                : "Common Mistake Avoided"}
                        </div>
                        {(language === "en" || language === "both" || !q.commonMistakeHi) &&
                          q.commonMistakeEn && (
                            <p className="text-xs leading-relaxed text-slate-800 sm:text-sm">
                              {formatMathText(q.commonMistakeEn)}
                            </p>
                          )}
                        {(language === "hi" || language === "both") && q.commonMistakeHi && (
                          <p
                            className={`lang-hi text-xs text-slate-800 sm:text-sm ${
                              language === "both" && q.commonMistakeEn
                                ? "mt-1.5 border-t border-black/5 pt-1.5"
                                : ""
                            }`}
                          >
                            {formatMathText(q.commonMistakeHi)}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Step-by-Step Explanation */}
                    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold tracking-wide text-slate-700 uppercase">
                          {isHi ? "चरण-दर-चरण हल" : "Step-by-Step Solution"}
                        </span>
                        {q.formula && (
                          <span className="max-w-full break-words rounded-md bg-indigo-100/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-800">
                            {formatMathText(q.formula)}
                          </span>
                        )}
                      </div>

                      {(language === "en" || language === "both" || !q.explanationHi) && (
                        <div className="whitespace-pre-line break-words text-xs leading-relaxed text-slate-800 sm:text-sm">
                          {formatMathText(q.explanationEn)}
                        </div>
                      )}
                      {(language === "hi" || language === "both") && q.explanationHi && (
                        <div
                          className={`lang-hi whitespace-pre-line break-words text-xs text-slate-800 sm:text-sm ${
                            language === "both" ? "mt-3 border-t border-slate-200 pt-3" : ""
                          }`}
                        >
                          {formatMathText(q.explanationHi)}
                        </div>
                      )}

                      {q.handwrittenSolution && (
                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-2.5 text-[11px] text-slate-500">
                          <span className="font-semibold text-slate-600">
                            {isHi ? "PDF हस्तलिखित नोट:" : "PDF Handwritten Note:"}
                          </span>
                          <span className="rounded bg-white px-2 py-0.5 font-mono text-slate-700 ring-1 ring-slate-200">
                            {formatMathText(q.handwrittenSolution)}
                          </span>
                        </div>
                      )}

                      {q.ocrDetail && (
                        <div className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-amber-50 px-2.5 py-2 text-[11px] text-amber-900 ring-1 ring-amber-200/80">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                          <span>
                            {language === "hi" ? q.ocrDetail.hi : q.ocrDetail.en}
                          </span>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Topic Breakdown */}
      {tab === "topics" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-1 text-base font-bold text-slate-900">
            {isHi ? "विषयवार प्रदर्शन (सबसे कमज़ोर ऊपर)" : "Topic-wise Breakdown (Weakest First)"}
          </h2>
          <p className="mb-5 text-xs text-slate-500">
            {isHi
              ? "किसी भी विषय पर क्लिक करके उसके सभी प्रश्नों की समीक्षा करें।"
              : "Click any topic row to jump straight to its question-by-question review."}
          </p>

          <div className="space-y-3">
            {topicStats.map((t) => {
              const correctPct = t.total > 0 ? (t.correct / t.total) * 100 : 0;
              const wrongPct = t.total > 0 ? (t.wrong / t.total) * 100 : 0;
              const skippedPct = t.total > 0 ? (t.skipped / t.total) * 100 : 0;

              return (
                <button
                  key={t.topic}
                  type="button"
                  onClick={() => {
                    setTab("review");
                    setFilter("all");
                    setTopicFilter(t.topic);
                  }}
                  className="block w-full cursor-pointer rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-indigo-300 hover:bg-slate-50/70"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-slate-900">
                      {getTopicLabel(t.topic, language)}
                    </div>
                    <div className="flex items-center gap-3 text-xs tabular-nums">
                      <span className="font-semibold text-emerald-700">
                        {t.correct} {isHi ? "सही" : "Correct"}
                      </span>
                      <span className="font-semibold text-rose-700">
                        {t.wrong} {isHi ? "गलत" : "Wrong"}
                      </span>
                      <span className="text-slate-500">
                        {t.skipped} {isHi ? "छोड़े" : "Skipped"}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-bold ${
                          t.attempted === 0
                            ? "bg-slate-100 text-slate-600"
                            : t.accuracy >= 75
                              ? "bg-emerald-100 text-emerald-800"
                              : t.accuracy >= 50
                                ? "bg-amber-100 text-amber-800"
                                : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {t.attempted === 0 ? "—" : `${t.accuracy}%`}
                      </span>
                    </div>
                  </div>

                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    {correctPct > 0 && (
                      <div
                        className="bg-emerald-500 transition-all"
                        style={{ width: `${correctPct}%` }}
                      />
                    )}
                    {wrongPct > 0 && (
                      <div
                        className="bg-rose-500 transition-all"
                        style={{ width: `${wrongPct}%` }}
                      />
                    )}
                    {skippedPct > 0 && (
                      <div
                        className="bg-slate-300 transition-all"
                        style={{ width: `${skippedPct}%` }}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 3: Formula Sheet */}
      {tab === "formulas" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-1 text-base font-bold text-slate-900">
            {isHi ? "स्रोत PDF सूत्र एवं नोट्स" : "Formulas & Notes from Source Sets"}
          </h2>
          <p className="mb-5 text-xs text-slate-500">
            {isHi
              ? `${result.meta.fileName} से प्रत्येक पृष्ठ के महत्वपूर्ण सूत्र यहाँ एकत्र किए गए हैं।`
              : `All formulas and notes extracted directly from ${result.meta.fileName}, grouped by page.`}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {formulaSheet.map((group) => (
              <div
                key={group.key}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="mb-2.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-indigo-100 px-2 py-0.5 text-xs font-bold text-indigo-800">
                    {isHi ? `पृष्ठ ${group.page}` : `Page ${group.page}`}
                  </span>
                  {group.source && (
                    <span className="inline-flex items-center rounded-md bg-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                      {group.source}
                    </span>
                  )}
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-800 sm:text-sm">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span className="break-words">{formatMathText(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
