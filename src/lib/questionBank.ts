import "server-only";
import rawData1 from "../../practise01.json";
import rawData2 from "../../practise02.json";
import rawData3 from "../../practise03.json";
import rawData4 from "../../practise04.json";
import rawData5 from "../../practise05.json";
import { SOLUTIONS_PART_1, type SolutionEntry } from "./solutionsPart1";
import { SOLUTIONS_PART_2 } from "./solutionsPart2";
import { SOLUTIONS_PRACTISE_03 } from "./solutionsPart3";
import { SOLUTIONS_PRACTISE_04 } from "./solutionsPart4";
import { SOLUTIONS_PRACTISE_05 } from "./solutionsPart5";
import type {
  DocumentMeta,
  FormulaPageGroup,
  OptionKey,
  PublicQuestion,
  QuestionDiagram,
  QuestionTable,
  QuizSetId,
  QuizSetOption,
  ReviewedQuestion,
  SubmitRequest,
  SubmitResponse,
  Topic,
  TopicStat,
} from "./types";
import { QUIZ_SET_IDS } from "./types";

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

interface RawDiagram {
  question_ref: string;
  description: string;
  svg: string;
}

interface RawQuestionBilingual {
  number: string;
  exam: string;
  question_en?: string;
  question_hi?: string;
  table?: QuestionTable;
  options?: Record<string, string>;
  handwritten_solution?: string | null;
}

interface RawPageBilingual {
  page: number;
  questions: RawQuestionBilingual[];
  formulas_and_notes?: string[];
  diagrams_and_notes?: string[];
  diagrams?: RawDiagram[];
}

interface RawDatasetBilingual {
  document: {
    file_name: string;
    series: string;
    type: string;
    lecture: string;
    brand: string;
    total_pages: number;
    notes: string[];
  };
  pages: RawPageBilingual[];
}

const dataset1 = rawData1 as RawDatasetP1;
const dataset2 = rawData2 as RawDatasetP2;
const dataset3 = rawData3 as RawDatasetBilingual;
const dataset4 = rawData4 as RawDatasetBilingual;
const dataset5 = rawData5 as RawDatasetBilingual;

const OPTION_KEYS: OptionKey[] = ["A", "B", "C", "D"];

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

function canonicalQuestionNumber(raw: string): string {
  const match = raw.toUpperCase().match(/Q\s*(\d+)/);
  return match ? `Q${match[1]}` : raw;
}

function isSafeSvg(svg: string): boolean {
  const trimmed = svg.trim();
  return (
    trimmed.startsWith("<svg") &&
    !/<script/i.test(trimmed) &&
    !/\son\w+\s*=/i.test(trimmed) &&
    !/javascript:/i.test(trimmed)
  );
}

function diagramsForQuestion(page: RawPageBilingual, number: string): QuestionDiagram[] {
  return (page.diagrams ?? [])
    .filter((diagram) => {
      const ref = diagram.question_ref.toUpperCase();
      return ref === number || ref.startsWith(`${number} `) || ref.startsWith(`${number}&`);
    })
    .filter((diagram) => isSafeSvg(diagram.svg))
    .map((diagram) => ({
      questionRef: diagram.question_ref,
      description: diagram.description,
      svg: diagram.svg,
    }));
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

function mergeBilingualQuestions(dataset: RawDatasetBilingual): Array<
  RawQuestionBilingual & {
    page: number;
    pageFormulas: string[];
    diagrams: QuestionDiagram[];
  }
> {
  const merged: Array<
    RawQuestionBilingual & {
      page: number;
      pageFormulas: string[];
      diagrams: QuestionDiagram[];
    }
  > = [];

  for (const page of dataset.pages) {
    const pageFormulas = [...(page.formulas_and_notes ?? []), ...(page.diagrams_and_notes ?? [])];

    for (const raw of page.questions) {
      const number = canonicalQuestionNumber(raw.number);
      const existing = merged.find((item) => item.number === number);
      const diagrams = diagramsForQuestion(page, number);

      if (existing) {
        existing.question_en = existing.question_en || raw.question_en;
        existing.question_hi = existing.question_hi || raw.question_hi;
        existing.table = existing.table ?? raw.table;
        existing.options = existing.options ?? raw.options;
        existing.handwritten_solution = raw.handwritten_solution ?? existing.handwritten_solution;
        existing.pageFormulas = Array.from(new Set([...existing.pageFormulas, ...pageFormulas]));
        existing.diagrams = [...existing.diagrams, ...diagrams];
        continue;
      }

      merged.push({
        ...raw,
        number,
        page: page.page,
        pageFormulas,
        diagrams,
      });
    }
  }

  return merged;
}

function buildBilingualBank(args: {
  setId: Exclude<QuizSetId, "practise01" | "practise02" | "combined">;
  fileName: string;
  sourceLabel: string;
  title: string;
  dataset: RawDatasetBilingual;
  solutions: Record<string, SolutionEntry>;
  idPrefix: string;
}): InternalBank {
  const questions: InternalQuestion[] = [];
  const formulaSheet: FormulaPageGroup[] = [];
  const examSet = new Set<string>();
  const merged = mergeBilingualQuestions(args.dataset);

  for (const page of args.dataset.pages) {
    const items = [...(page.formulas_and_notes ?? []), ...(page.diagrams_and_notes ?? [])];
    if (items.length) {
      formulaSheet.push({
        key: `${args.idPrefix}-${page.page}`,
        page: page.page,
        source: args.fileName,
        items,
      });
    }
  }

  for (const q of merged) {
    const solution = args.solutions[q.number];
    if (!solution) {
      throw new Error(`Missing solution mapping for ${args.fileName} question ${q.number}`);
    }
    if (!q.question_en || !q.options) {
      throw new Error(`Incomplete question payload for ${args.fileName} ${q.number}`);
    }

    examSet.add(q.exam);
    questions.push({
      id: `${args.idPrefix}-${q.number}`,
      number: q.number,
      page: q.page,
      exam: q.exam,
      sourceLabel: args.sourceLabel,
      question_en: q.question_en,
      question_hi: q.question_hi ?? "",
      ...(q.table ? { table: q.table } : {}),
      ...(q.diagrams.length ? { diagrams: q.diagrams } : {}),
      options: normalizeOptions(q.options),
      topic: solution.topic,
      ocrNoteDuringTest: solution.ocrNoteDuringTest,
      handwrittenSolution: q.handwritten_solution ?? null,
      pageFormulas: q.pageFormulas,
      solution,
    });
  }

  return {
    meta: {
      setId: args.setId,
      fileName: args.fileName,
      title: args.title,
      series: args.dataset.document.series,
      type: args.dataset.document.type,
      lecture: args.dataset.document.lecture,
      brand: args.dataset.document.brand,
      totalPages: args.dataset.document.total_pages,
      totalQuestions: questions.length,
      hasHindi: questions.some((q) => Boolean(q.question_hi)),
      notes: args.dataset.document.notes,
      exams: Array.from(examSet),
      topics: computeTopicCounts(questions),
    },
    questions,
    formulaSheet,
  };
}

const BANK_P1 = buildBankP1();
const BANK_P2 = buildBankP2();
const BANK_P3 = buildBilingualBank({
  setId: "practise03",
  fileName: "practise03.json",
  sourceLabel: "Lecture-3",
  title: "Lecture-3 · SSC CGL Mains 2023 (Bilingual)",
  dataset: dataset3,
  solutions: SOLUTIONS_PRACTISE_03,
  idPrefix: "p3",
});
const BANK_P4 = buildBilingualBank({
  setId: "practise04",
  fileName: "practise04.json",
  sourceLabel: "Lecture-2",
  title: "Lecture-2 · SSC CGL Mains 2024 (Bilingual)",
  dataset: dataset4,
  solutions: SOLUTIONS_PRACTISE_04,
  idPrefix: "p4",
});
const BANK_P5 = buildBilingualBank({
  setId: "practise05",
  fileName: "practise05.json",
  sourceLabel: "Lecture-1",
  title: "Lecture-1 · SSC CGL Mains 2025 (Bilingual)",
  dataset: dataset5,
  solutions: SOLUTIONS_PRACTISE_05,
  idPrefix: "p5",
});

function withDisplayPrefix(questions: InternalQuestion[], prefix: string): InternalQuestion[] {
  return questions.map((q) => ({ ...q, number: `${prefix}-${q.number}` }));
}

const COMBINED_QUESTIONS: InternalQuestion[] = [
  ...withDisplayPrefix(BANK_P5.questions, "L1"),
  ...withDisplayPrefix(BANK_P4.questions, "L2"),
  ...withDisplayPrefix(BANK_P3.questions, "L3"),
  ...withDisplayPrefix(BANK_P1.questions, "L4"),
  ...withDisplayPrefix(BANK_P2.questions, "L+"),
];

const BANK_COMBINED: InternalBank = {
  meta: {
    setId: "combined",
    fileName: "practise01.json … practise05.json",
    title: "Combined Full Mock (Lectures 1–4 + Level +1)",
    series: dataset1.document.series,
    type: "Combined Mock Test",
    lecture: "ALL LECTURES",
    brand: dataset1.document.brand,
    totalPages:
      BANK_P1.meta.totalPages +
      BANK_P2.meta.totalPages +
      BANK_P3.meta.totalPages +
      BANK_P4.meta.totalPages +
      BANK_P5.meta.totalPages,
    totalQuestions: COMBINED_QUESTIONS.length,
    hasHindi: true,
    difficultyLevel: "SSC CGL Mains Lectures 1–4 + Level +1",
    notes: [
      `Combines Lecture-1 (${BANK_P5.meta.totalQuestions}), Lecture-2 (${BANK_P4.meta.totalQuestions}), Lecture-3 (${BANK_P3.meta.totalQuestions}), Lecture-4 (${BANK_P1.meta.totalQuestions}) and Level +1 (${BANK_P2.meta.totalQuestions}).`,
      "Level +1 questions from practise02.json are shown in English only.",
    ],
    exams: Array.from(
      new Set([
        ...BANK_P5.meta.exams,
        ...BANK_P4.meta.exams,
        ...BANK_P3.meta.exams,
        ...BANK_P1.meta.exams,
        ...BANK_P2.meta.exams,
      ])
    ),
    topics: computeTopicCounts(COMBINED_QUESTIONS),
  },
  questions: COMBINED_QUESTIONS,
  formulaSheet: [
    ...BANK_P5.formulaSheet,
    ...BANK_P4.formulaSheet,
    ...BANK_P3.formulaSheet,
    ...BANK_P1.formulaSheet,
    ...BANK_P2.formulaSheet,
  ],
};

const AVAILABLE_SETS: QuizSetOption[] = [
  {
    id: "practise05",
    title: "Lecture-1",
    titleHi: "लेक्चर-1",
    subtitle: `${BANK_P5.meta.totalQuestions} Qs · Bilingual · CGL Mains ’25`,
    subtitleHi: `${BANK_P5.meta.totalQuestions} प्रश्न · द्विभाषी · CGL Mains ’25`,
    lecture: "LECTURE-1",
    totalQuestions: BANK_P5.meta.totalQuestions,
    hasHindi: true,
  },
  {
    id: "practise04",
    title: "Lecture-2",
    titleHi: "लेक्चर-2",
    subtitle: `${BANK_P4.meta.totalQuestions} Qs · Bilingual · CGL Mains ’24`,
    subtitleHi: `${BANK_P4.meta.totalQuestions} प्रश्न · द्विभाषी · CGL Mains ’24`,
    lecture: "LECTURE-2",
    totalQuestions: BANK_P4.meta.totalQuestions,
    hasHindi: true,
  },
  {
    id: "practise03",
    title: "Lecture-3",
    titleHi: "लेक्चर-3",
    subtitle: `${BANK_P3.meta.totalQuestions} Qs · Bilingual · CGL Mains ’23`,
    subtitleHi: `${BANK_P3.meta.totalQuestions} प्रश्न · द्विभाषी · CGL Mains ’23`,
    lecture: "LECTURE-3",
    totalQuestions: BANK_P3.meta.totalQuestions,
    hasHindi: true,
  },
  {
    id: "practise01",
    title: "Lecture-4",
    titleHi: "लेक्चर-4",
    subtitle: `${BANK_P1.meta.totalQuestions} Qs · Bilingual · CGL Mains ’22 & ’24`,
    subtitleHi: `${BANK_P1.meta.totalQuestions} प्रश्न · द्विभाषी · CGL Mains ’22 & ’24`,
    lecture: "LECTURE-4",
    totalQuestions: BANK_P1.meta.totalQuestions,
    hasHindi: true,
  },
  {
    id: "practise02",
    title: "Level +1",
    titleHi: "लेवल +1",
    subtitle: `${BANK_P2.meta.totalQuestions} Qs · English (UK) · Multi-step`,
    subtitleHi: `${BANK_P2.meta.totalQuestions} प्रश्न · अंग्रेज़ी (UK) · बहु-चरणीय`,
    lecture: "LECTURE-4-EXTENDED",
    totalQuestions: BANK_P2.meta.totalQuestions,
    hasHindi: false,
    difficulty: "Level +1",
  },
  {
    id: "combined",
    title: "Combined Full Mock",
    titleHi: "संयुक्त फुल मॉक",
    subtitle: `All ${COMBINED_QUESTIONS.length} Qs · Lectures 1–4 + Level +1`,
    subtitleHi: `सभी ${COMBINED_QUESTIONS.length} प्रश्न · लेक्चर 1–4 + लेवल +1`,
    lecture: "ALL SETS",
    totalQuestions: COMBINED_QUESTIONS.length,
    hasHindi: true,
  },
];

const BANKS: Record<QuizSetId, InternalBank> = {
  practise01: BANK_P1,
  practise02: BANK_P2,
  practise03: BANK_P3,
  practise04: BANK_P4,
  practise05: BANK_P5,
  combined: BANK_COMBINED,
};

const QUESTION_MAP = new Map<string, InternalQuestion>();
for (const bank of [BANK_P1, BANK_P2, BANK_P3, BANK_P4, BANK_P5]) {
  for (const q of bank.questions) QUESTION_MAP.set(q.id, q);
}

export function normalizeSetId(raw: string | null | undefined): QuizSetId {
  if (raw && (QUIZ_SET_IDS as string[]).includes(raw)) {
    return raw as QuizSetId;
  }
  return "practise05";
}

function getFullMeta(setId: QuizSetId): DocumentMeta {
  return {
    ...BANKS[setId].meta,
    availableSets: AVAILABLE_SETS,
  };
}

function toPublicQuestion(q: InternalQuestion): PublicQuestion {
  return {
    id: q.id,
    number: q.number,
    page: q.page,
    exam: q.exam,
    ...(q.sourceLabel ? { sourceLabel: q.sourceLabel } : {}),
    question_en: q.question_en,
    question_hi: q.question_hi,
    ...(q.table ? { table: q.table } : {}),
    ...(q.diagrams ? { diagrams: q.diagrams } : {}),
    options: {
      A: q.options.A,
      B: q.options.B,
      C: q.options.C,
      D: q.options.D,
    },
    topic: q.topic,
    ...(q.subTopic ? { subTopic: q.subTopic } : {}),
    ...(q.ocrNoteDuringTest ? { ocrNoteDuringTest: q.ocrNoteDuringTest } : {}),
  };
}

export function getPublicQuiz(rawSetId?: string | null): {
  setId: QuizSetId;
  meta: DocumentMeta;
  questions: PublicQuestion[];
} {
  const setId = normalizeSetId(rawSetId);
  const bank = BANKS[setId];

  return {
    setId,
    meta: getFullMeta(setId),
    questions: bank.questions.map(toPublicQuestion),
  };
}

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

  const seen = new Set<string>();
  const uniqueIds = requestedIds.filter((id) => {
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });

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
      ...toPublicQuestion({ ...q, number: displayNumberMap.get(id) ?? q.number }),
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
