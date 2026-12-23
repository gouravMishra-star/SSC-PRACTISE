import "server-only";
import rawData1 from "../../practise01.json";
import rawData2 from "../../practise02.json";
import { SOLUTIONS_PART_1, type SolutionEntry } from "./solutionsPart1";
import { SOLUTIONS_PART_2 } from "./solutionsPart2";
import type {
  DocumentMeta,
  FormulaPageGroup,
  OptionKey,
  PublicQuestion,
  QuestionTable,
  QuizSetId,
  QuizSetOption,
  ReviewedQuestion,
  SubmitRequest,
  SubmitResponse,
  Topic,
  TopicStat,
} from "./types";

const SOLUTIONS_P1: Record<string, SolutionEntry> = {
  ...SOLUTIONS_PART_1,
  ...SOLUTIONS_PART_2,
};

interface RawQuestionP1 {
  number: string;
  exam: string;
  question_en: string;
  question_hi: string;
  table?: QuestionTable;
  options: Record<string, string>;
  handwritten_solution: string | null;
}

interface RawPageP1 {
  page: number;
  questions: RawQuestionP1[];
  formulas_and_notes: string[];
}

interface RawDatasetP1 {
  document: {
    file_name: string;
    series: string;
    type: string;
    lecture: string;
    brand: string;
    total_pages: number;
    notes: string[];
  };
  pages: RawPageP1[];
}

interface RawQuestionP2 {
  number: string;
  exam: string;
  topic: string;
  question: string;
  options: Record<string, string>;
  answer: string;
  solution: string;
}

interface RawPageP2 {
  page: number;
  questions: RawQuestionP2[];
  formulas_and_notes: string[];
}

interface RawDatasetP2 {
  document: {
    title: string;
    series: string;
    type: string;
    lecture: string;
    brand: string;
    locale?: string;
    difficulty_level?: string;
    total_pages: number;
    total_questions: number;
    notes: string[];
  };
  pages: RawPageP2[];
}

const dataset1 = rawData1 as RawDatasetP1;
const dataset2 = rawData2 as RawDatasetP2;

const OPTION_KEYS: OptionKey[] = ["A", "B", "C", "D"];

/**
 * Normalizes inconsistent option keys from JSON datasets:
 * - Q1 (practise01) uses lowercase ("a", "b", "c", "d")
 * - Q58 (practise01) uses numeric ("1", "2", "3", "4")
 * - All others use uppercase ("A", "B", "C", "D")
 */
function normalizeOptions(rawOptions: Record<string, string>): Record<OptionKey, string> {
  const numericMap: Record<string, OptionKey> = {
    "1": "A",
    "2": "B",
    "3": "C",
    "4": "D",
  };

  const normalized: Partial<Record<OptionKey, string>> = {};
  for (const [key, value] of Object.entries(rawOptions)) {
    const upper = key.toUpperCase();
    const mappedKey =
      upper === "A" || upper === "B" || upper === "C" || upper === "D"
        ? (upper as OptionKey)
        : numericMap[key];

    if (mappedKey) {
      normalized[mappedKey] = String(value);
    }
  }

  return {
    A: normalized.A ?? "",
    B: normalized.B ?? "",
    C: normalized.C ?? "",
    D: normalized.D ?? "",
  };
}

function mapPractise02Topic(rawTopic: string): Topic {
  const t = rawTopic.toLowerCase();
  if (t.includes("probability")) return "Probability";
  if (t.includes("statistic")) return "Statistics";
  if (t.includes("trigonometry") || t.includes("height")) return "Trigonometry";
  if (t.includes("mensuration") || t.includes("pyramid")) return "Mensuration";
  if (t.includes("geometry") || t.includes("quadrilateral") || t.includes("polygon")) {
    return "Geometry";
  }
  if (t.includes("linear equation") || t.includes("algebra")) return "Algebra";
  if (t.includes("number system") || t.includes("hcf") || t.includes("lcm")) {
    return "Number System";
  }
  return "Arithmetic";
}

function computeTopicCounts(questions: { topic: Topic }[]): { name: Topic; count: number }[] {
  const counts = new Map<Topic, number>();
  for (const q of questions) {
    counts.set(q.topic, (counts.get(q.topic) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

interface InternalQuestion extends PublicQuestion {
  handwrittenSolution: string | null;
  pageFormulas: string[];
  solution: SolutionEntry;
}

interface InternalBank {
  meta: Omit<DocumentMeta, "availableSets">;
  questions: InternalQuestion[];
  formulaSheet: FormulaPageGroup[];
}

function buildBankP1(): InternalBank {
  const questions: InternalQuestion[] = [];
  const formulaSheet: FormulaPageGroup[] = [];
  const examSet = new Set<string>();

  for (const page of dataset1.pages) {
    if (page.formulas_and_notes?.length) {
      formulaSheet.push({
        key: `p1-${page.page}`,
        page: page.page,
        source: "practise01.json",
        items: page.formulas_and_notes,
      });
    }

    for (const q of page.questions) {
      const solution = SOLUTIONS_P1[q.number];
      if (!solution) {
        throw new Error(`Missing solution mapping for practise01 question ${q.number}`);
      }

      examSet.add(q.exam);
      questions.push({
        id: q.number,
        number: q.number,
        page: page.page,
        exam: q.exam,
        sourceLabel: "Lecture-4",
        question_en: q.question_en,
        question_hi: q.question_hi,
        table: q.table,
        options: normalizeOptions(q.options),
        topic: solution.topic,
        ocrNoteDuringTest: solution.ocrNoteDuringTest,
        handwrittenSolution: q.handwritten_solution,
        pageFormulas: page.formulas_and_notes ?? [],
        solution,
      });
    }
  }

  return {
    meta: {
      setId: "practise01",
      fileName: "practise01.json",
      title: "Lecture-4 · SSC CGL Mains (Bilingual)",
      series: dataset1.document.series,
      type: dataset1.document.type,
      lecture: dataset1.document.lecture,
      brand: dataset1.document.brand,
      totalPages: dataset1.document.total_pages,
      totalQuestions: questions.length,
      hasHindi: true,
      notes: dataset1.document.notes,
      exams: Array.from(examSet),
      topics: computeTopicCounts(questions),
    },
    questions,
    formulaSheet,
  };
}

function buildBankP2(): InternalBank {
  const questions: InternalQuestion[] = [];
  const formulaSheet: FormulaPageGroup[] = [];
  const examSet = new Set<string>();

  for (const page of dataset2.pages) {
    if (page.formulas_and_notes?.length) {
      formulaSheet.push({
        key: `p2-${page.page}`,
        page: page.page,
        source: "practise02.json",
        items: page.formulas_and_notes,
      });
    }

    for (const q of page.questions) {
      const upperAnswer = q.answer.toUpperCase();
      if (
        upperAnswer !== "A" &&
        upperAnswer !== "B" &&
        upperAnswer !== "C" &&
        upperAnswer !== "D"
      ) {
        throw new Error(`Invalid answer key "${q.answer}" for practise02 question ${q.number}`);
      }

      const topic = mapPractise02Topic(q.topic);
      examSet.add(q.exam);

      questions.push({
        id: `p2-${q.number}`,
        number: q.number,
        page: page.page,
        exam: q.exam,
        sourceLabel: "Level +1",
        question_en: q.question,
        question_hi: "",
        options: normalizeOptions(q.options),
        topic,
        subTopic: q.topic,
        handwrittenSolution: null,
        pageFormulas: page.formulas_and_notes ?? [],
        solution: {
          answer: upperAnswer as OptionKey,
          topic,
          formula: page.formulas_and_notes?.[0],
          explanationEn: q.solution,
          explanationHi: "",
          commonMistakeEn: "",
          commonMistakeHi: "",
        },
      });
    }
  }

  return {
    meta: {
      setId: "practise02",
      fileName: "practise02.json",
      title: dataset2.document.title,
      series: dataset2.document.series,
      type: dataset2.document.type,
      lecture: dataset2.document.lecture,
      brand: dataset2.document.brand,
      totalPages: dataset2.document.total_pages,
      totalQuestions: questions.length,
      hasHindi: false,
      difficultyLevel: dataset2.document.difficulty_level,
      notes: dataset2.document.notes,
      exams: Array.from(examSet),
      topics: computeTopicCounts(questions),
    },
    questions,
    formulaSheet,
  };
}

const BANK_P1 = buildBankP1();
const BANK_P2 = buildBankP2();

const COMBINED_QUESTIONS: InternalQuestion[] = [
  ...BANK_P1.questions.map((q) => ({ ...q, number: `P1-${q.number}` })),
  ...BANK_P2.questions.map((q) => ({ ...q, number: `P2-${q.number}` })),
];

const BANK_COMBINED: InternalBank = {
  meta: {
    setId: "combined",
    fileName: "practise01.json + practise02.json",
    title: "Combined Practice Set (Lecture-4 + Level +1)",
    series: dataset1.document.series,
    type: "Combined Mock Test",
    lecture: "LECTURE-4 + EXTENDED",
    brand: dataset1.document.brand,
    totalPages: BANK_P1.meta.totalPages + BANK_P2.meta.totalPages,
    totalQuestions: COMBINED_QUESTIONS.length,
    hasHindi: true,
    difficultyLevel: "SSC CGL Mains + Level +1",
    notes: [
      `Combines ${BANK_P1.meta.totalQuestions} bilingual questions from practise01.json and ${BANK_P2.meta.totalQuestions} Level +1 British English questions from practise02.json.`,
      "Questions from practise02.json are shown in English only.",
    ],
    exams: Array.from(new Set([...BANK_P1.meta.exams, ...BANK_P2.meta.exams])),
    topics: computeTopicCounts(COMBINED_QUESTIONS),
  },
  questions: COMBINED_QUESTIONS,
  formulaSheet: [...BANK_P1.formulaSheet, ...BANK_P2.formulaSheet],
};

const AVAILABLE_SETS: QuizSetOption[] = [
  {
    id: "practise01",
    title: "Lecture-4 (Original)",
    titleHi: "लेक्चर-4 (मूल सेट)",
    subtitle: "58 Qs · Bilingual EN + HI · CGL Mains ’22 & ’24",
    subtitleHi: "58 प्रश्न · द्विभाषी EN + HI · CGL Mains ’22 & ’24",
    lecture: "LECTURE-4",
    totalQuestions: BANK_P1.meta.totalQuestions,
    hasHindi: true,
  },
  {
    id: "practise02",
    title: "Level +1 (Extended)",
    titleHi: "लेवल +1 (विस्तारित)",
    subtitle: "20 Qs · English (UK) · Multi-step Mains + 1",
    subtitleHi: "20 प्रश्न · अंग्रेज़ी (UK) · Mains + 1",
    lecture: "LECTURE-4-EXTENDED",
    totalQuestions: BANK_P2.meta.totalQuestions,
    hasHindi: false,
    difficulty: "Level +1",
  },
  {
    id: "combined",
    title: "Combined Full Mock",
    titleHi: "संयुक्त फुल मॉक",
    subtitle: `All ${COMBINED_QUESTIONS.length} Qs · Original + Level +1`,
    subtitleHi: `सभी ${COMBINED_QUESTIONS.length} प्रश्न · मूल + लेवल +1`,
    lecture: "ALL SETS",
    totalQuestions: COMBINED_QUESTIONS.length,
    hasHindi: true,
  },
];

const BANKS: Record<QuizSetId, InternalBank> = {
  practise01: BANK_P1,
  practise02: BANK_P2,
  combined: BANK_COMBINED,
};

// Unified lookup map by internal question ID (no collisions: P1 uses Q*, P2 uses p2-Q*)
const QUESTION_MAP = new Map<string, InternalQuestion>();
for (const q of BANK_P1.questions) QUESTION_MAP.set(q.id, q);
for (const q of BANK_P2.questions) QUESTION_MAP.set(q.id, q);

export function normalizeSetId(raw: string | null | undefined): QuizSetId {
  if (raw === "practise02" || raw === "combined") return raw;
  return "practise01";
}

function getFullMeta(setId: QuizSetId): DocumentMeta {
  return {
    ...BANKS[setId].meta,
    availableSets: AVAILABLE_SETS,
  };
}

/**
 * Returns sanitized questions for the active test session.
 * NO answers, NO handwritten solutions, NO explanations, NO formula hints are exposed.
 */
export function getPublicQuiz(rawSetId?: string | null): {
  setId: QuizSetId;
  meta: DocumentMeta;
  questions: PublicQuestion[];
} {
  const setId = normalizeSetId(rawSetId);
  const bank = BANKS[setId];

  const sanitized: PublicQuestion[] = bank.questions.map((q) => ({
    id: q.id,
    number: q.number,
    page: q.page,
    exam: q.exam,
    ...(q.sourceLabel ? { sourceLabel: q.sourceLabel } : {}),
    question_en: q.question_en,
    question_hi: q.question_hi,
    ...(q.table ? { table: q.table } : {}),
    options: {
      A: q.options.A,
      B: q.options.B,
      C: q.options.C,
      D: q.options.D,
    },
    topic: q.topic,
    ...(q.subTopic ? { subTopic: q.subTopic } : {}),
    ...(q.ocrNoteDuringTest ? { ocrNoteDuringTest: q.ocrNoteDuringTest } : {}),
  }));

  return {
    setId,
    meta: getFullMeta(setId),
    questions: sanitized,
  };
}

/**
 * Grades a completed test submission on the server and returns full analysis & explanations.
 */
export function gradeSubmission(payload: SubmitRequest): SubmitResponse {
  const setId = normalizeSetId(payload.setId);
  const bank = BANKS[setId];
  const markingScheme = payload.markingScheme === "ssc" ? "ssc" : "standard";
  const marksPerCorrect = markingScheme === "ssc" ? 3 : 1;
  const negativeMarks = markingScheme === "ssc" ? 1 : 0;

  const markedSet = new Set(Array.isArray(payload.markedIds) ? payload.markedIds : []);
  const requestedIds =
    Array.isArray(payload.questionIds) && payload.questionIds.length > 0
      ? payload.questionIds.filter((id) => QUESTION_MAP.has(id))
      : bank.questions.map((q) => q.id);

  // Deduplicate while preserving order
  const seen = new Set<string>();
  const uniqueIds = requestedIds.filter((id) => {
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });

  // In combined mode, preserve P1-/P2- display prefixes
  const displayNumberMap = new Map(bank.questions.map((q) => [q.id, q.number]));

  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  let score = 0;
  let marked = 0;

  const topicBuckets = new Map<
    Topic,
    { total: number; attempted: number; correct: number; wrong: number; skipped: number; marks: number }
  >();

  const reviews: ReviewedQuestion[] = uniqueIds.map((id) => {
    const q = QUESTION_MAP.get(id)!;
    const rawSelected = payload.answers?.[id];
    const selectedAnswer: OptionKey | null =
      rawSelected && OPTION_KEYS.includes(rawSelected) ? rawSelected : null;

    const isMarked = markedSet.has(id);
    if (isMarked) marked += 1;

    let status: ReviewedQuestion["status"] = "skipped";
    let marksAwarded = 0;

    if (!selectedAnswer) {
      status = "skipped";
      skipped += 1;
    } else if (selectedAnswer === q.solution.answer) {
      status = "correct";
      correct += 1;
      marksAwarded = marksPerCorrect;
    } else {
      status = "wrong";
      wrong += 1;
      marksAwarded = -negativeMarks;
    }

    score += marksAwarded;

    const bucket = topicBuckets.get(q.topic) ?? {
      total: 0,
      attempted: 0,
      correct: 0,
      wrong: 0,
      skipped: 0,
      marks: 0,
    };
    bucket.total += 1;
    if (status === "correct") {
      bucket.attempted += 1;
      bucket.correct += 1;
    } else if (status === "wrong") {
      bucket.attempted += 1;
      bucket.wrong += 1;
    } else {
      bucket.skipped += 1;
    }
    bucket.marks += marksAwarded;
    topicBuckets.set(q.topic, bucket);

    const timeSec = Math.max(0, Math.round(payload.perQuestionTime?.[id] ?? 0));

    return {
      id: q.id,
      number: displayNumberMap.get(id) ?? q.number,
      page: q.page,
      exam: q.exam,
      ...(q.sourceLabel ? { sourceLabel: q.sourceLabel } : {}),
      question_en: q.question_en,
      question_hi: q.question_hi,
      ...(q.table ? { table: q.table } : {}),
      options: q.options,
      topic: q.topic,
      ...(q.subTopic ? { subTopic: q.subTopic } : {}),
      ...(q.ocrNoteDuringTest ? { ocrNoteDuringTest: q.ocrNoteDuringTest } : {}),
      selectedAnswer,
      correctAnswer: q.solution.answer,
      status,
      marksAwarded,
      maxMarks: marksPerCorrect,
      isMarked,
      timeSpentSec: timeSec,
      explanationEn: q.solution.explanationEn,
      explanationHi: q.solution.explanationHi,
      commonMistakeEn: q.solution.commonMistakeEn,
      commonMistakeHi: q.solution.commonMistakeHi,
      formula: q.solution.formula,
      handwrittenSolution: q.handwrittenSolution,
      ocrDetail: q.solution.ocrDetail,
      pageFormulas: q.pageFormulas,
    };
  });

  const totalQuestions = reviews.length;
  const attempted = correct + wrong;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 1000) / 10 : 0;
  const maxScore = totalQuestions * marksPerCorrect;
  const percentage = maxScore > 0 ? Math.round((Math.max(0, score) / maxScore) * 1000) / 10 : 0;
  const safeTime = Math.max(0, Math.round(payload.timeSpentSec ?? 0));
  const avgTimePerAttemptSec = attempted > 0 ? Math.round(safeTime / attempted) : 0;

  const topicStats: TopicStat[] = Array.from(topicBuckets.entries())
    .map(([topic, b]) => ({
      topic,
      total: b.total,
      attempted: b.attempted,
      correct: b.correct,
      wrong: b.wrong,
      skipped: b.skipped,
      accuracy: b.attempted > 0 ? Math.round((b.correct / b.attempted) * 100) : 0,
      marks: b.marks,
      maxMarks: b.total * marksPerCorrect,
    }))
    .sort((a, b) => {
      if (a.wrong !== b.wrong && (a.attempted === 0 || b.attempted === 0)) {
        return b.wrong - a.wrong;
      }
      if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
      return b.wrong - a.wrong;
    });

  const weakTopics = topicStats.filter((t) => t.wrong > 0 || (t.attempted > 0 && t.accuracy < 60));

  return {
    meta: getFullMeta(setId),
    summary: {
      totalQuestions,
      attempted,
      correct,
      wrong,
      skipped,
      marked,
      accuracy,
      score,
      maxScore,
      percentage,
      markingScheme,
      marksPerCorrect,
      negativeMarks,
      timeSpentSec: safeTime,
      avgTimePerAttemptSec,
    },
    topicStats,
    weakTopics,
    reviews,
    formulaSheet: bank.formulaSheet,
  };
}
