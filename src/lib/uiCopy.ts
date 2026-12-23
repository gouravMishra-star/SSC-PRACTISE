import type { Language, Topic } from "./types";

export const TOPIC_LABELS_HI: Record<Topic, string> = {
  Arithmetic: "अंकगणित (Arithmetic)",
  Algebra: "बीजगणित (Algebra)",
  Geometry: "ज्यामिति (Geometry)",
  Trigonometry: "त्रिकोणमिति (Trigonometry)",
  Mensuration: "क्षेत्रमिति (Mensuration)",
  Statistics: "सांख्यिकी (Statistics)",
  Probability: "प्रायिकता (Probability)",
  "Number System": "संख्या पद्धति (Number System)",
};

export function getTopicLabel(topic: Topic, lang: Language): string {
  if (lang === "hi") return TOPIC_LABELS_HI[topic];
  return topic;
}

export function pickText(en: string, hi: string, lang: Language): string {
  return lang === "hi" ? hi : en;
}
