export type Language = "en" | "hi" | "both";

export type OptionKey = "A" | "B" | "C" | "D";

export type MarkingScheme = "standard" | "ssc";

export type QuizSetId =
  | "practise01"
  | "practise02"
  | "practise03"
  | "practise04"
  | "practise05"
  | "combined";

export const QUIZ_SET_IDS: QuizSetId[] = [
  "practise05",
  "practise04",
  "practise03",
  "practise01",
  "practise02",
  "combined",
];

export type Topic =
  | "Arithmetic"
  | "Algebra"
  | "Geometry"
  | "Trigonometry"
  | "Mensuration"
  | "Statistics"
  | "Probability"
  | "Number System";

export interface QuestionTable {
  class_intervals: string[];
  frequencies: number[];
  note?: string;
  total_frequency?: number;
}

export interface QuestionDiagram {
  questionRef: string;
  description: string;
  svg: string;
}

export interface QuizSetOption {
  id: QuizSetId;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  lecture: string;
  totalQuestions: number;
  hasHindi: boolean;
  difficulty?: string;
}

export interface DocumentMeta {
  setId: QuizSetId;
  fileName: string;
  title: string;
  series: string;
  type: string;
  lecture: string;
  brand: string;
  totalPages: number;
  totalQuestions: number;
  hasHindi: boolean;
  difficultyLevel?: string;
  notes: string[];
  exams: string[];
  topics: { name: Topic; count: number }[];
  availableSets: QuizSetOption[];
}

/**
 * Sanitized question object sent to the client BEFORE submission.
 * Deliberately excludes correctAnswer, handwrittenSolution, explanations, and formulas.
 */
export interface PublicQuestion {
  id: string;
  number: string;
  page: number;
  exam: string;
  sourceLabel?: string;
  question_en: string;
  question_hi: string;
  table?: QuestionTable;
  diagrams?: QuestionDiagram[];
  options: Record<OptionKey, string>;
  topic: Topic;
  subTopic?: string;
  ocrNoteDuringTest?: {
    en: string;
    hi: string;
  };
}

export interface QuizResponse {
  setId: QuizSetId;
  meta: DocumentMeta;
  questions: PublicQuestion[];
}

export interface SubmitRequest {
  setId?: QuizSetId;
  questionIds: string[];
  answers: Record<string, OptionKey | undefined>;
  markedIds: string[];
  timeSpentSec: number;
  markingScheme: MarkingScheme;
  perQuestionTime?: Record<string, number>;
}

export type ReviewStatus = "correct" | "wrong" | "skipped";

export interface ReviewedQuestion extends PublicQuestion {
  selectedAnswer: OptionKey | null;
  correctAnswer: OptionKey;
  status: ReviewStatus;
  marksAwarded: number;
  maxMarks: number;
  isMarked: boolean;
  timeSpentSec: number;
  explanationEn: string;
  explanationHi: string;
  commonMistakeEn: string;
  commonMistakeHi: string;
  formula?: string;
  handwrittenSolution: string | null;
  ocrDetail?: {
    en: string;
    hi: string;
  };
  pageFormulas: string[];
}

export interface TopicStat {
  topic: Topic;
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  marks: number;
  maxMarks: number;
}

export interface ScoreSummary {
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  marked: number;
  accuracy: number;
  score: number;
  maxScore: number;
  percentage: number;
  markingScheme: MarkingScheme;
  marksPerCorrect: number;
  negativeMarks: number;
  timeSpentSec: number;
  avgTimePerAttemptSec: number;
}

export interface FormulaPageGroup {
  key: string;
  page: number;
  source?: string;
  items: string[];
}

export interface SubmitResponse {
  meta: DocumentMeta;
  summary: ScoreSummary;
  topicStats: TopicStat[];
  weakTopics: TopicStat[];
  reviews: ReviewedQuestion[];
  formulaSheet: FormulaPageGroup[];
}
