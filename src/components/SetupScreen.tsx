"use client";

import {
  ArrowRight,
  BookOpen,
  Clock,
  Globe,
  Layers,
  Shuffle,
  ShieldCheck,
  Target,
  AlertCircle,
  Sparkles,
  Loader2,
  History,
} from "lucide-react";
import type {
  DocumentMeta,
  Language,
  MarkingScheme,
  QuizSetId,
  ScoreSummary,
  Topic,
} from "@/lib/types";
import { getTopicLabel } from "@/lib/uiCopy";

export type QuestionSetMode = "all" | "10" | "20" | "topic";

export interface TestConfig {
  language: Language;
  setMode: QuestionSetMode;
  selectedTopics: Topic[];
  markingScheme: MarkingScheme;
  timedMode: boolean;
  timerMinutes: number;
  shuffle: boolean;
}

interface SetupScreenProps {
  meta: DocumentMeta;
  config: TestConfig;
  activeSetId: QuizSetId;
  switchingSet?: boolean;
  onSelectSet: (setId: QuizSetId) => void;
  onChange: (next: Partial<TestConfig>) => void;
  selectedCount: number;
  onStart: () => void;
  hasSavedSession?: boolean;
  onResumeSession?: () => void;
  onDiscardSession?: () => void;
  hasLastResult?: boolean;
  lastResultSummary?: ScoreSummary | null;
  onViewLastResult?: () => void;
}

const LANGUAGE_CARDS: {
  id: Language;
  title: string;
  subtitle: string;
  badge: string;
}[] = [
  {
    id: "en",
    title: "English",
    subtitle: "Questions, analysis & solutions in English",
    badge: "EN",
  },
  {
    id: "hi",
    title: "हिन्दी (Hindi)",
    subtitle: "प्रश्न, विश्लेषण और विस्तृत हल हिंदी में",
    badge: "हि",
  },
  {
    id: "both",
    title: "Bilingual (EN + HI)",
    subtitle: "See English & Hindi side-by-side",
    badge: "2X",
  },
];

function summarizeExams(exams: string[]): string {
  if (exams.length === 0) return "SSC CGL Mains";
  if (exams.length === 1) return exams[0].replace("SSC CGL MAINS", "CGL Mains").trim();

  const years = Array.from(
    new Set(
      exams
        .map((exam) => exam.match(/20\d{2}/)?.[0])
        .filter((year): year is string => Boolean(year))
    )
  ).sort();

  if (years.length === 0) return `${exams.length} Tags`;
  if (years.length <= 3) {
    return `Mains ${years.map((year) => `’${year.slice(2)}`).join(", ")}`;
  }
  return `Mains ’${years[0].slice(2)}–’${years[years.length - 1].slice(2)}`;
}

export function SetupScreen({
  meta,
  config,
  activeSetId,
  switchingSet = false,
  onSelectSet,
  onChange,
  selectedCount,
  onStart,
  hasSavedSession,
  onResumeSession,
  onDiscardSession,
  hasLastResult,
  lastResultSummary,
  onViewLastResult,
}: SetupScreenProps) {
  const isHi = config.language === "hi";
  const isEnglishOnlySet = !meta.hasHindi;

  const toggleTopic = (topic: Topic) => {
    const exists = config.selectedTopics.includes(topic);
    const next = exists
      ? config.selectedTopics.filter((t) => t !== topic)
      : [...config.selectedTopics, topic];
    onChange({ selectedTopics: next, setMode: "topic" });
  };

  const modeButtons: { id: QuestionSetMode; labelEn: string; labelHi: string }[] = [
    { id: "all", labelEn: `Full Set (${meta.totalQuestions})`, labelHi: `सभी (${meta.totalQuestions})` },
    ...(meta.totalQuestions > 20
      ? [{ id: "20" as const, labelEn: "Standard (20)", labelHi: "20 प्रश्न" }]
      : []),
    ...(meta.totalQuestions > 10
      ? [{ id: "10" as const, labelEn: "Quick Drill (10)", labelHi: "त्वरित (10)" }]
      : []),
    { id: "topic", labelEn: "By Topic", labelHi: "विषय अनुसार" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      {/* Header Hero */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:mb-8 sm:p-8">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-700 ring-1 ring-inset ring-indigo-200/70">
              <BookOpen className="h-3.5 w-3.5" />
              {meta.series}
            </span>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {meta.lecture}
            </span>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {meta.brand}
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {isHi
              ? "SSC CGL Maths अभ्यास स्टूडियो"
              : "SSC CGL Maths Practice Studio"}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {isHi
              ? "अपना प्रश्न सेट व भाषा चुनें और अभ्यास शुरू करें। टेस्ट समाप्त होने पर आपको विस्तृत विश्लेषण, सही उत्तर और गलत प्रश्नों की समझ मिलेगी।"
              : "Choose your practice set and language to test in exam-authentic mode. Submit when ready to unlock full analysis and step-by-step solutions."}
          </p>
        </div>

        {/* Practice Paper Selector */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-600 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              {isHi ? "अभ्यास सेट चुनें" : "Choose Practice Set"}
            </div>
            {switchingSet && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                {isHi ? "लोड हो रहा है…" : "Loading…"}
              </span>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {meta.availableSets.map((item) => {
              const active = item.id === activeSetId;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={switchingSet}
                  onClick={() => onSelectSet(item.id)}
                  className={`cursor-pointer rounded-xl border-2 p-3.5 text-left transition-all disabled:opacity-60 ${
                    active
                      ? "border-indigo-600 bg-indigo-50/60 shadow-sm"
                      : "border-slate-200 bg-slate-50/40 hover:border-indigo-300 hover:bg-white"
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold tracking-wide text-slate-500 ring-1 ring-slate-200">
                      {item.lecture}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                        active
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-200/80 text-slate-700"
                      }`}
                    >
                      {item.totalQuestions} Q
                    </span>
                  </div>
                  <div className="text-sm font-bold text-slate-900">
                    {isHi ? item.titleHi : item.title}
                  </div>
                  <p className="mt-1 text-xs leading-snug text-slate-600">
                    {isHi ? item.subtitleHi : item.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-4">
          <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
            <div className="text-xs font-medium text-slate-500">
              {isHi ? "कुल प्रश्न" : "Total Questions"}
            </div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
              {meta.totalQuestions}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
            <div className="text-xs font-medium text-slate-500">
              {isHi ? "अध्याय / विषय" : "Topics Covered"}
            </div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
              {meta.topics.length}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
            <div className="text-xs font-medium text-slate-500">
              {isHi ? "स्रोत पृष्ठ" : "Source Pages"}
            </div>
            <div className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
              {meta.totalPages}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
            <div className="text-xs font-medium text-slate-500">
              {isHi ? "परीक्षाएँ" : "Exam Tags"}
            </div>
            <div className="mt-0.5 truncate text-sm font-semibold text-slate-900">
              {summarizeExams(meta.exams)}
            </div>
          </div>
        </div>

        {/* Source notes (dynamic per dataset) */}
        {meta.notes.length > 0 && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div className="min-w-0 space-y-0.5">
              <span className="font-semibold">
                {isHi ? "स्रोत नोट:" : "Source note:"}
              </span>{" "}
              {activeSetId === "practise01" && isHi
                ? "मूल PDF/OCR में Q39 अनुपस्थित है, इसलिए Q1 से Q59 तक कुल 58 प्रश्न मैप किए गए हैं।"
                : isHi
                  ? "स्रोत नोट्स OCR से आए हैं। अधूरे या गड़बड़ प्रश्नों को आधिकारिक पेपर के अनुसार सुधारकर अभ्यास में जोड़ा गया है।"
                  : meta.notes[0]}
            </div>
          </div>
        )}
      </div>

      {/* Resume saved session banner */}
      {hasSavedSession && onResumeSession && onDiscardSession && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3.5 sm:px-5">
          <div className="text-sm text-indigo-900">
            <span className="font-semibold">
              {isHi ? "अधूरा टेस्ट मिला:" : "Unfinished session found:"}
            </span>{" "}
            {isHi
              ? "क्या आप वहीं से जारी रखना चाहते हैं?"
              : "Would you like to continue where you left off?"}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDiscardSession}
              className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-indigo-100"
            >
              {isHi ? "हटाएँ" : "Discard"}
            </button>
            <button
              type="button"
              onClick={onResumeSession}
              className="cursor-pointer rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              {isHi ? "जारी रखें" : "Resume Test"}
            </button>
          </div>
        </div>
      )}

      {/* Last completed result banner (from localStorage) */}
      {hasLastResult && lastResultSummary && onViewLastResult && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2 text-sm text-emerald-950">
            <History className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>
              <span className="font-semibold">
                {isHi ? "पिछला परिणाम:" : "Last result:"}
              </span>{" "}
              <span className="tabular-nums">
                {lastResultSummary.score}/{lastResultSummary.maxScore} (
                {lastResultSummary.accuracy}%{" "}
                {isHi ? "सटीकता" : "accuracy"})
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={onViewLastResult}
            className="cursor-pointer rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
          >
            {isHi ? "विश्लेषण देखें" : "View Analysis"}
          </button>
        </div>
      )}

      {/* Main Config Card */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="min-w-0 space-y-6 lg:col-span-2">
          {/* 1. Language Selection */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Globe className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-slate-900">
                  {isHi ? "1. भाषा चुनें" : "1. Select Language"}
                </h2>
                <p className="text-xs text-slate-500">
                  {isEnglishOnlySet
                    ? isHi
                      ? "यह सेट केवल अंग्रेज़ी में उपलब्ध है।"
                      : "This set is available in English only."
                    : isHi
                      ? "आप टेस्ट या विश्लेषण के दौरान भी भाषा बदल सकते हैं"
                      : "You can switch languages anytime during the test or review"}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {LANGUAGE_CARDS.map((card) => {
                const active = config.language === card.id;
                const unavailable = isEnglishOnlySet && card.id !== "en";
                return (
                  <button
                    key={card.id}
                    type="button"
                    disabled={unavailable}
                    onClick={() => onChange({ language: card.id })}
                    className={`rounded-xl border-2 p-4 text-left transition-all ${
                      unavailable
                        ? "cursor-not-allowed border-slate-100 bg-slate-50/70 opacity-55"
                        : active
                          ? "cursor-pointer border-indigo-600 bg-indigo-50/50 shadow-sm"
                          : "cursor-pointer border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                          active && !unavailable
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {card.badge}
                      </span>
                      <span
                        className={`h-4 w-4 rounded-full border-2 ${
                          active && !unavailable
                            ? "border-indigo-600 bg-indigo-600 ring-2 ring-indigo-100"
                            : "border-slate-300"
                        }`}
                      />
                    </div>
                    <div className="mt-3 text-sm font-bold text-slate-900">
                      {card.title}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-slate-500">
                      {unavailable
                        ? isHi
                          ? "इस सेट में उपलब्ध नहीं"
                          : "Not available for this set"
                        : card.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Question Set & Topic Selection */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Layers className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-slate-900">
                  {isHi ? "2. प्रश्न संख्या चुनें" : "2. Choose Question Subset"}
                </h2>
                <p className="text-xs text-slate-500">
                  {isHi
                    ? "पूरा पेपर या किसी विशेष विषय का अभ्यास करें"
                    : "Take the full mock or drill specific weak topics"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              {modeButtons.map((mode) => {
                const active = config.setMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => onChange({ setMode: mode.id })}
                    className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all sm:flex-1 ${
                      active
                        ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {isHi ? mode.labelHi : mode.labelEn}
                  </button>
                );
              })}
            </div>

            {config.setMode === "topic" && (
              <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                <div className="mb-2.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600">
                    {isHi ? "अभ्यास के लिए विषय चुनें:" : "Select topics to include:"}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        selectedTopics:
                          config.selectedTopics.length === meta.topics.length
                            ? []
                            : meta.topics.map((t) => t.name),
                      })
                    }
                    className="cursor-pointer font-semibold text-indigo-600 hover:underline"
                  >
                    {config.selectedTopics.length === meta.topics.length
                      ? isHi
                        ? "सभी हटाएँ"
                        : "Clear all"
                      : isHi
                        ? "सभी चुनें"
                        : "Select all"}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {meta.topics.map((t) => {
                    const selected = config.selectedTopics.includes(t.name);
                    return (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => toggleTopic(t.name)}
                        className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                          selected
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
                        }`}
                      >
                        <span>{getTopicLabel(t.name, config.language)}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                            selected
                              ? "bg-white/20 text-white"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {t.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Exam Settings + Start CTA */}
        <div className="flex min-w-0 flex-col gap-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 text-base font-semibold text-slate-900">
              {isHi ? "3. टेस्ट सेटिंग्स" : "3. Test Settings"}
            </h2>

            {/* Marking Scheme */}
            <div className="mb-5">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Target className="h-3.5 w-3.5 text-indigo-600" />
                {isHi ? "अंक योजना" : "Marking Scheme"}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onChange({ markingScheme: "standard" })}
                  className={`cursor-pointer rounded-lg border px-2.5 py-2 text-left text-xs transition-all ${
                    config.markingScheme === "standard"
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <div className="font-bold">+1 / 0</div>
                  <div className="text-[11px] opacity-80">
                    {isHi ? "सामान्य अभ्यास" : "No negative"}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ markingScheme: "ssc" })}
                  className={`cursor-pointer rounded-lg border px-2.5 py-2 text-left text-xs transition-all ${
                    config.markingScheme === "ssc"
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <div className="font-bold">+3 / -1</div>
                  <div className="text-[11px] opacity-80">SSC CGL Mains</div>
                </button>
              </div>
            </div>

            {/* Timer Toggle */}
            <div className="mb-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-indigo-600" />
                  {isHi ? "टाइमर मोड" : "Timer Mode"}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={config.timedMode}
                  onClick={() => onChange({ timedMode: !config.timedMode })}
                  className={`cursor-pointer relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
                    config.timedMode ? "bg-indigo-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                      config.timedMode ? "translate-x-4.5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
              {config.timedMode ? (
                <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                  <span className="text-slate-600">
                    {isHi ? "कुल समय (मिनट)" : "Duration (mins)"}
                  </span>
                  <input
                    type="number"
                    min={5}
                    max={180}
                    value={config.timerMinutes}
                    onChange={(e) =>
                      onChange({
                        timerMinutes: Math.max(5, Math.min(180, Number(e.target.value) || 30)),
                      })
                    }
                    className="w-16 rounded-md border border-slate-300 bg-white px-2 py-1 text-center font-semibold text-slate-900 tabular-nums focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  {isHi
                    ? "स्टॉपवॉच चलेगी — कोई समय सीमा नहीं"
                    : "Untimed stopwatch mode (no forced cutoff)"}
                </p>
              )}
            </div>

            {/* Shuffle Toggle */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Shuffle className="h-3.5 w-3.5 text-indigo-600" />
                {isHi ? "प्रश्न क्रम बदलें" : "Shuffle Questions"}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={config.shuffle}
                onClick={() => onChange({ shuffle: !config.shuffle })}
                className={`cursor-pointer relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
                  config.shuffle ? "bg-indigo-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                    config.shuffle ? "translate-x-4.5" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Start Card */}
          <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-600 to-indigo-700 p-5 text-white shadow-md sm:p-6">
            <div className="flex items-center gap-2 text-xs font-medium text-indigo-100">
              <ShieldCheck className="h-4 w-4" />
              {isHi ? "तैयार सत्र" : "Session Ready"}
            </div>
            <div className="mt-2 text-2xl font-bold tabular-nums">
              {selectedCount} {isHi ? "प्रश्न" : selectedCount === 1 ? "Question" : "Questions"}
            </div>
            <div className="mt-1 text-xs text-indigo-100">
              {config.markingScheme === "ssc"
                ? `+3 / -1 · Max ${selectedCount * 3} marks`
                : `+1 / 0 · Max ${selectedCount} marks`}
              {" · "}
              {config.language === "en"
                ? "English"
                : config.language === "hi"
                  ? "हिन्दी"
                  : "EN + HI"}
            </div>

            <button
              type="button"
              disabled={selectedCount === 0 || switchingSet}
              onClick={onStart}
              className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-indigo-700 shadow-sm transition-all hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isHi ? "अभ्यास शुरू करें" : "Start Practice"}
              <ArrowRight className="h-4 w-4" />
            </button>
            {selectedCount === 0 && (
              <p className="mt-2 text-center text-xs text-indigo-100">
                {isHi ? "कृपया कम से कम एक विषय चुनें" : "Select at least one topic to start."}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
