import "server-only";
import type { OptionKey, Topic } from "./types";

export interface SolutionEntry {
  answer: OptionKey;
  topic: Topic;
  formula?: string;
  explanationEn: string;
  explanationHi: string;
  commonMistakeEn: string;
  commonMistakeHi: string;
  ocrNoteDuringTest?: { en: string; hi: string };
  ocrDetail?: { en: string; hi: string };
}

export const SOLUTIONS_PART_1: Record<string, SolutionEntry> = {
  Q1: {
    answer: "A",
    topic: "Arithmetic",
    formula: "P(t) = P₀ × (1 + r/100)ᵗ",
    explanationEn:
      "Population in 2018 = 50,000 (rate = 6% p.a.).\nGoing back 2 years to 2016: A = 50,000 / (1.06)² = 50,000 / 1.1236 = 44,499.82 ≈ 44,500 (next integer).\nGoing forward 2 years to 2020: B = 50,000 × (53/50)² = 50,000 × 2809/2500 = 56,180.\nTherefore, B - A = 56,180 - 44,500 = 11,680.",
    explanationHi:
      "2018 में जनसंख्या = 50,000 (दर = 6% वार्षिक)।\n2 वर्ष पहले (2016): A = 50,000 / (1.06)² = 50,000 / 1.1236 = 44,499.82 ≈ 44,500 (निकटतम अगला पूर्णांक)।\n2 वर्ष बाद (2020): B = 50,000 × (53/50)² = 56,180।\nअतः B - A = 56,180 - 44,500 = 11,680।",
    commonMistakeEn:
      "A common mistake is using simple interest (12% decrease and 12% increase -> 56,000 - 44,000 = 12,000) or taking B for 2021 (3 years after 2018) instead of 2020 (2 years after 2018).",
    commonMistakeHi:
      "सामान्य गलती यह होती है कि छात्र चक्रवृद्धि के बजाय साधारण ब्याज (12% वृद्धि/कमी) मान लेते हैं या 2020 (2 वर्ष) की जगह 2021 (3 वर्ष) की जनसंख्या निकाल देते हैं।",
  },
  Q2: {
    answer: "B",
    topic: "Probability",
    formula: "P(A or B) = (Favorable outcomes) / (Total outcomes)",
    explanationEn:
      "Total marbles = 6 (white) + 8 (black) + 4 (red) + 3 (blue) = 21.\nFavorable (black or blue) = 8 + 3 = 11.\nSince the two events are mutually exclusive, P(black or blue) = 11/21.",
    explanationHi:
      "कुल कंचे = 6 (सफेद) + 8 (काले) + 4 (लाल) + 3 (नीले) = 21।\nअनुकूल परिणाम (काला या नीला) = 8 + 3 = 11।\nदोनों घटनाएँ परस्पर अपवर्जी हैं, इसलिए प्रायिकता = 11/21।",
    commonMistakeEn:
      "Watch out for multiplying probabilities (8/21 × 3/21) instead of adding them for an 'OR' event, or forgetting to include one color when summing the total.",
    commonMistakeHi:
      "'या (OR)' वाली स्थिति में प्रायिकताओं को गुणा नहीं बल्कि जोड़ा जाता है। केवल काला (8/21) या गलत कुल संख्या लेने से उत्तर गलत हो जाता है।",
  },
  Q3: {
    answer: "D",
    topic: "Arithmetic",
    formula: "Work = Efficiency × Time; Flow rate ∝ d²",
    explanationEn:
      "Ratio of flow rates (efficiency) = 2² : 3² : 4² = 4 : 9 : 16.\nTotal capacity of tank = Biggest tap efficiency × its time = 16 × 81 = 1296 units.\nCombined efficiency = 4 + 9 + 16 = 29 units/min.\nTime together = 1296 / 29 = 44 20/29 minutes.",
    explanationHi:
      "प्रवाह दर (दक्षता) का अनुपात = 2² : 3² : 4² = 4 : 9 : 16।\nटंकी की कुल क्षमता = सबसे बड़े नल की दक्षता × समय = 16 × 81 = 1296 इकाई।\nतीनों नलों की कुल दक्षता = 4 + 9 + 16 = 29 इकाई/मिनट।\nएक साथ लगने वाला समय = 1296 / 29 = 44 20/29 मिनट।",
    commonMistakeEn:
      "Using the diameter ratio (2:3:4) directly instead of squaring it (4:9:16), or dividing 1296 by 29 carelessly (all options end in 20/29, so double-check the quotient 29 × 44 = 1276).",
    commonMistakeHi:
      "व्यासों का सीधा अनुपात (2:3:4) लेने की गलती न करें — यहाँ अनुपात वर्गों (4:9:16) के बराबर है। साथ ही 29 × 44 = 1276 की जाँच जरूर करें क्योंकि सभी विकल्पों में 20/29 समान है।",
  },
  Q4: {
    answer: "D",
    topic: "Geometry",
    formula: "Tangential quadrilateral: AB + CD = BC + AD",
    explanationEn:
      "When a circle is inscribed inside a quadrilateral (touches all four sides), the sums of opposite sides are equal (Pitot's theorem).\nAB + CD = BC + AD\n18 + CD = 21 + 15 = 36\nCD = 36 - 18 = 18 cm.",
    explanationHi:
      "जब कोई वृत्त चतुर्भुज की चारों भुजाओं को स्पर्श करता है, तो विपरीत भुजाओं का योग बराबर होता है।\nAB + CD = BC + AD\n18 + CD = 21 + 15 = 36\nCD = 36 - 18 = 18 सेमी।",
    commonMistakeEn:
      "Pairing adjacent sides instead of opposite sides (e.g., setting AB + BC = AD + CD) gives 18 + 21 - 15 = 24 or wrong subtraction 21 + 18 - 15.",
    commonMistakeHi:
      "विपरीत भुजाओं (AB, CD) के बजाय आसन्न भुजाओं (AB, BC) को जोड़ने से गलत समीकरण बन जाता है।",
  },
  Q5: {
    answer: "C",
    topic: "Trigonometry",
    formula: "Distance between opposite sides = h(cot 30° + cot 60°)",
    explanationEn:
      "Let height of lighthouse be h.\nDistances of the two ships from the base are h cot 30° = h√3 and h cot 60° = h/√3.\nSince they are on opposite sides:\nh√3 + h/√3 = 230√3\nh × (4/√3) = 230√3\nh = (230 × 3) / 4 = 690 / 4 = 172.5 m.",
    explanationHi:
      "मान लें प्रकाश स्तंभ की ऊँचाई h है।\nदोनों जहाजों की दूरी क्रमशः h cot 30° = h√3 और h cot 60° = h/√3 है।\nचूँकि वे विपरीत दिशाओं में हैं:\nh√3 + h/√3 = 230√3 ⇒ 4h/√3 = 230√3\nh = (230 × 3)/4 = 690/4 = 172.5 मीटर।",
    commonMistakeEn:
      "Subtracting the two distances (h√3 - h/√3) as if the ships were on the same side of the lighthouse instead of adding them for opposite sides.",
    commonMistakeHi:
      "जहाज विपरीत दिशाओं में हैं इसलिए दूरियाँ जुड़ेंगी (h√3 + h/√3), घटेंगी नहीं।",
  },
  Q6: {
    answer: "A",
    topic: "Arithmetic",
    formula: "Income - Expenditure = Saving",
    explanationEn:
      "Let incomes be 7x and 4x, expenditures be 3y and y.\n7x - 3y = 4800 and 4x - y = 4800.\nMultiply second equation by 3: 12x - 3y = 14400.\nSubtract first: 5x = 9600 ⇒ x = 1920.\nSum of incomes = 7x + 4x = 11x = 11 × 1920 = ₹21,120.",
    explanationHi:
      "मान लें आय 7x और 4x तथा व्यय 3y और y है।\n7x - 3y = 4800 और 4x - y = 4800।\nदूसरे समीकरण को 3 से गुणा करने पर: 12x - 3y = 14400।\nपहला घटाने पर: 5x = 9600 ⇒ x = 1920।\nदोनों की कुल आय = 11x = 11 × 1920 = ₹21,120।",
    commonMistakeEn:
      "Directly taking ratio difference 7 - 3 = 4 units and 4 - 1 = 3 units without equalizing the cross-difference (shortcut: scale ratios so saving units match: 7:4 stays 7:4, 3:1 becomes 9:3 — wait difference of income = 3, exp = 2, so multiply income by 2 -> 14:8 and exp by 3 -> 9:3; now saving = 5 units = 4800 => 1 unit = 960, sum = 22 × 960 = 21,120).",
    commonMistakeHi:
      "दोनों अनुपातों का अंतर (7-3=4 और 4-1=3) बराबर नहीं है; बिना अंतर बराबर किए 4800 से भाग देने पर गलत उत्तर आता है।",
  },
  Q7: {
    answer: "B",
    topic: "Arithmetic",
    formula: "Overall Profit % = (Total Profit / Total CP) × 100",
    explanationEn:
      "Transaction 1: CP₁ = ₹5,000, SP₁ = ₹6,000 (Profit = ₹1,000).\nTransaction 2: CP₂ = ₹8,000, SP₂ = ₹10,000 (Profit = ₹2,000).\nTotal CP = 5,000 + 8,000 = ₹13,000.\nTotal SP = 6,000 + 10,000 = ₹16,000.\nOverall Profit = ₹3,000.\nOverall Profit % = (3,000 / 13,000) × 100 = 23.0769% ≈ 23.08%.",
    explanationHi:
      "लेन-देन 1: CP = ₹5,000, SP = ₹6,000 (लाभ = ₹1,000)।\nलेन-देन 2: CP = ₹8,000, SP = ₹10,000 (लाभ = ₹2,000)।\nकुल CP = ₹13,000, कुल SP = ₹16,000, कुल लाभ = ₹3,000।\nकुल लाभ % = (3,000 / 13,000) × 100 ≈ 23.08%।",
    commonMistakeEn:
      "Taking the average of individual profit percentages (20% and 25% → 22.5%) or dividing profit by Total SP (3/16 = 18.75% — notice option C is that exact trap!).",
    commonMistakeHi:
      "लाभ प्रतिशत हमेशा कुल क्रय मूल्य (CP = 13,000) पर निकलता है, विक्रय मूल्य (SP = 16,000) पर नहीं (3/16 = 18.75% विकल्प C एक जाल है)।",
  },
  Q8: {
    answer: "C",
    topic: "Arithmetic",
    formula: "Distance d = T × (b² - r²) / (2b)",
    explanationEn:
      "Boat speed b = 10 km/h, river speed r = 4.5 km/h.\nDownstream speed = 10 + 4.5 = 14.5 km/h.\nUpstream speed = 10 - 4.5 = 5.5 km/h.\nTotal time = d/14.5 + d/5.5 = 2.\nUsing formula: d = 2 × (10² - 4.5²) / (2 × 10) = (100 - 20.25) / 10 = 79.75 / 10 = 7.975 ≈ 7.98 km.",
    explanationHi:
      "नाव की चाल b = 10 किमी/घंटा, धारा की चाल r = 4.5 किमी/घंटा।\nअनुकूल चाल = 14.5 किमी/घंटा, प्रतिकूल चाल = 5.5 किमी/घंटा।\nसूत्र से: d = कुल समय × (b² - r²) / (2b) = 2 × (100 - 20.25) / 20 = 79.75 / 10 = 7.975 ≈ 7.98 किमी।",
    commonMistakeEn:
      "Forgetting to divide by 2 when computing one-way distance, or writing 10 × 2 = 20 instead of using the harmonic relation (b² - r²)/(2b).",
    commonMistakeHi:
      "जाने-आने की कुल दूरी को एक तरफ की दूरी समझ लेना, या 7.975 को ठीक से 7.98 में पूर्णांकित न करना।",
  },
  Q9: {
    answer: "A",
    topic: "Algebra",
    formula: "Infinitely many solutions: a₁/a₂ = b₁/b₂ = c₁/c₂",
    explanationEn:
      "For equations 17x + my + 102 = 0 and 23x + 299y + 138 = 0:\nCheck ratio of x and constant terms: 17/23 and 102/138 = (17×6)/(23×6) = 17/23.\nSet 17/23 = m/299.\nSince 299 = 23 × 13, m = 17 × 13 = 221.",
    explanationHi:
      "समीकरण 17x + my + 102 = 0 और 23x + 299y + 138 = 0 के लिए:\nअनंत हल की शर्त: a₁/a₂ = b₁/b₂ = c₁/c₂।\n17/23 = m/299 (= 102/138)।\nचूँकि 299 = 23 × 13, इसलिए m = 17 × 13 = 221।",
    commonMistakeEn:
      "Arithmetic error when dividing 299 by 23 (23 × 13 = 299, then 17 × 13 = 221, not 219 or 223).",
    commonMistakeHi:
      "299 ÷ 23 = 13 और 17 × 13 = 221 की गणना में इकाई अंक (7×3 = 21 → 1) जाँचकर गलती से बचें।",
  },
  Q10: {
    answer: "D",
    topic: "Algebra",
    formula: "No solution (parallel lines): a₁/a₂ = b₁/b₂ ≠ c₁/c₂",
    explanationEn:
      "Equations: 18x - 72y + 13 = 0 and 7x - my - 17 = 0.\nHere a₁/a₂ = 18/7, b₁/b₂ = (-72)/(-m) = 72/m.\nSet 18/7 = 72/m.\nSince 72 = 18 × 4, m = 7 × 4 = 28.\nAlso c₁/c₂ = 13/(-17) ≠ 18/7, so parallel lines (no solution) holds.",
    explanationHi:
      "कोई हल न होने (समानांतर रेखाएँ) की शर्त: a₁/a₂ = b₁/b₂ ≠ c₁/c₂।\n18/7 = (-72)/(-m) = 72/m।\nचूँकि 72 = 18 × 4, इसलिए m = 7 × 4 = 28। (13/-17 ≠ 18/7 की पुष्टि होती है।)",
    commonMistakeEn:
      "Mixing up the signs of b₁ and b₂ (-72 and -m give positive 72/m) or solving for 18/72 = m/7 instead of 18/7 = 72/m.",
    commonMistakeHi:
      "ऋणात्मक चिह्नों (-72 और -m) को आपस में सही से न काटना या अनुपात उल्टा लिख देना।",
  },
  Q11: {
    answer: "C",
    topic: "Arithmetic",
    formula: "Profit = Investment × Time ⇒ Investment = Profit / Time",
    explanationEn:
      "Investment ratio = (Profit / Time) ratio = 4/3 : 3/2 : 14/7 = 4/3 : 3/2 : 2.\nMultiply every term by LCM(3, 2, 1) = 6:\n(4/3)×6 : (3/2)×6 : 2×6 = 8 : 9 : 12.",
    explanationHi:
      "निवेश = लाभ / समय।\nअनुपात = 4/3 : 3/2 : 14/7 = 4/3 : 3/2 : 2।\n3 और 2 के LCM = 6 से गुणा करने पर: 8 : 9 : 12।",
    commonMistakeEn:
      "Multiplying Profit × Time (12 : 6 : 98) instead of dividing Profit by Time.",
    commonMistakeHi:
      "लाभ को समय से भाग देने के बजाय गुणा कर देना सामान्य भूल है।",
  },
  Q12: {
    answer: "D",
    topic: "Number System",
    formula: "If HCF = h, numbers are hx and hy where gcd(x, y) = 1",
    explanationEn:
      "Let the two numbers be 10x and 10y, where x and y are co-prime (HCF = 1).\nProduct: (10x)(10y) = 1500 ⇒ 100xy = 1500 ⇒ xy = 15.\nFactor pairs of 15: (1, 15) and (3, 5). Both pairs are co-prime!\nSo there are 2 possible pairs: (10, 150) and (30, 50).",
    explanationHi:
      "मान लें संख्याएँ 10x और 10y हैं, जहाँ x और y सह-अभाज्य हैं।\nगुणनफल: 100xy = 1500 ⇒ xy = 15।\n15 के सह-अभाज्य युग्म: (1, 15) और (3, 5)।\nअतः कुल संभावित युग्म = 2।",
    commonMistakeEn:
      "Dividing 1500 by 10 instead of 10² = 100, which yields xy = 150 and gives too many pairs (option C = 4 is a common trap).",
    commonMistakeHi:
      "1500 को केवल 10 से भाग देना (10×10 = 100 से भाग देना चाहिए) या उलटे क्रम (15,1) और (5,3) को अलग-अलग गिन लेना।",
  },
  Q13: {
    answer: "D",
    topic: "Mensuration",
    formula: "Inner rectangle = (L - 2w) × (B - 2w); Perimeter = 2(l + b)",
    explanationEn:
      "Outer park: 120 m × 104 m. Path width = 1 m inside on all sides.\nInner dimensions: length = 120 - 2(1) = 118 m, width = 104 - 2(1) = 102 m.\nPerimeter of inside edge = 2(118 + 102) = 2 × 220 = 440 m.\nCost at ₹2.50/m = 440 × 2.50 = ₹1,100.",
    explanationHi:
      "बाहरी माप: 120 × 104 मी। भीतर 1 मी चौड़ा रास्ता है।\nभीतरी माप: लंबाई = 120 - 2 = 118 मी, चौड़ाई = 104 - 2 = 102 मी।\nभीतरी परिमाप = 2(118 + 102) = 440 मी।\nकुल लागत = 440 × 2.50 = ₹1,100।",
    commonMistakeEn:
      "Subtracting 1 m instead of 2 m from each dimension (giving 119 × 103 → perimeter 444 → ₹1,110) or using the outer perimeter 448 × 2.5 = ₹1,120 (option C trap!).",
    commonMistakeHi:
      "दोनों सिरों से 1-1 मी (कुल 2 मी) घटाने के बजाय केवल 1 मी घटाना, या बाहरी परिमाप 448 मी का उपयोग कर देना (₹1,120 विकल्प C जाल है)।",
  },
  Q14: {
    answer: "C",
    topic: "Number System",
    formula: "Sum of first n cubes = [n(n+1)/2]²; Avg = [n(n+1)²]/4",
    explanationEn:
      "Sum of cubes of first 5 natural numbers = [5 × 6 / 2]² = 15² = 225.\n(Check: 1 + 8 + 27 + 64 + 125 = 225.)\nAverage = 225 / 5 = 45.",
    explanationHi:
      "प्रथम 5 प्राकृतिक संख्याओं के घनों का योग = [5×6/2]² = 15² = 225।\n(जाँच: 1 + 8 + 27 + 64 + 125 = 225।)\nऔसत = 225 / 5 = 45।",
    commonMistakeEn:
      "Mixing up the sum of squares formula with sum of cubes, or forgetting to divide the sum 225 by n = 5.",
    commonMistakeHi:
      "वर्गों के योग का सूत्र लगा देना या योग निकालने के बाद 5 से भाग देना भूल जाना।",
  },
  Q15: {
    answer: "D",
    topic: "Arithmetic",
    formula: "Half-yearly: Rate = R/2, Periods = 2t; CI = P[(1 + r)ⁿ - 1]",
    explanationEn:
      "Principal P = ₹8,000. Annual rate = 20% ⇒ half-yearly rate = 10%.\nTime = 1 year ⇒ 2 half-yearly periods.\nEffective CI rate = 10 + 10 + (10×10)/100 = 21%.\nCI = 21% of 8,000 = ₹1,680.",
    explanationHi:
      "मूलधन P = ₹8,000, अर्धवार्षिक दर = 20%/2 = 10%, समय = 2 छमाही।\nप्रभावी चक्रवृद्धि दर = 10 + 10 + 1 = 21%।\nCI = 8,000 × 21/100 = ₹1,680।",
    commonMistakeEn:
      "Calculating simple interest (20% of 8,000 = ₹1,600) or forgetting the interest-on-interest term (₹80 in the second half-year).",
    commonMistakeHi:
      "अर्धवार्षिक में दर आधी और समय दुगुना करना होता है; दूसरी छमाही में पहले ब्याज (₹800) पर मिलने वाला 10% = ₹80 जोड़ना न भूलें।",
  },
  Q16: {
    answer: "B",
    topic: "Geometry",
    formula: "3 collinear points ⇒ 0 circles pass through all 3",
    explanationEn:
      "Using the Hindi/original question values: AB = 9 cm, BC = 11 cm, AC = 20 cm.\nSince AB + BC = 9 + 11 = 20 = AC, points A, B, and C are collinear (lie on a straight line).\nA unique circle requires 3 non-collinear points. Therefore, 0 circles can pass through all three points.",
    explanationHi:
      "AB = 9 सेमी, BC = 11 सेमी, AC = 20 सेमी।\nचूँकि AB + BC = 9 + 11 = 20 = AC, इसलिए बिंदु A, B और C संरेख (एक ही सीधी रेखा में) हैं।\nतीन संरेख बिंदुओं से होकर कोई भी वृत्त नहीं गुजर सकता, अतः उत्तर 0 है।",
    commonMistakeEn:
      "Assuming '3 points always determine 1 unique circle' without first checking the triangle inequality (collinearity condition).",
    commonMistakeHi:
      "यह मान लेना कि तीन बिंदुओं से हमेशा 1 वृत्त बनता है — पहले जाँचें कि कहीं AB + BC = AC तो नहीं (संरेख होने पर 0 वृत्त बनते हैं)।",
    ocrNoteDuringTest: {
      en: "Note: The source PDF OCR wrote AB = 2 cm in English, while the Hindi text shows the intended value AB = 9 cm.",
      hi: "सूचना: मूल PDF के अंग्रेज़ी OCR में AB = 2 सेमी छपा था; सही मान हिंदी प्रश्न के अनुसार AB = 9 सेमी है।",
    },
    ocrDetail: {
      en: "In the source JSON, English OCR misread '9 cm' as '2 cm'. Hindi text correctly shows AB = 9 cm, making AB + BC = 20 = AC.",
      hi: "मूल JSON के अंग्रेज़ी पाठ में OCR त्रुटि से '9 सेमी' को '2 सेमी' पढ़ा गया था, जबकि हिंदी पाठ में AB = 9 सेमी सही है।",
    },
  },
  Q17: {
    answer: "C",
    topic: "Mensuration",
    formula: "Largest sphere in cube of side a has diameter d = a, V = (4/3)πr³",
    explanationEn:
      "Diameter of the largest sphere = side of cube = 21 cm ⇒ radius r = 21/2 cm.\nVolume = (4/3) × (22/7) × (21/2) × (21/2) × (21/2)\n= 11 × 21 × 21 = 11 × 441 = 4,851 cm³.",
    explanationHi:
      "सबसे बड़े गोले का व्यास = घन की भुजा = 21 सेमी ⇒ त्रिज्या r = 21/2 सेमी।\nआयतन = (4/3) × (22/7) × (21/2)³ = 11 × 21 × 21 = 4,851 सेमी³।",
    commonMistakeEn:
      "Using r = 21 instead of r = 21/2, or making a multiplication error with 11 × 441 (note: divisibility by 11 immediately eliminates 3851? wait 3-8+5-1 = -1 ≠ 0, 4-8+5-1 = 0 ⇒ 4851!).",
    commonMistakeHi:
      "त्रिज्या को व्यास (21 सेमी) मान लेने या 11 की विभाज्यता से विकल्प न जाँचने पर गलती हो सकती है (4+5 = 8+1 ⇒ 4851, 11 से विभाज्य है)।",
  },
  Q18: {
    answer: "D",
    topic: "Statistics",
    formula: "Mode = l + [(f₁ - f₀) / (2f₁ - f₀ - f₂)] × h",
    explanationEn:
      "Highest frequency f₁ = 11 lies in modal class 25–30.\nSo lower limit l = 25, class width h = 5, preceding frequency f₀ = 9, succeeding frequency f₂ = 10.\nMode = 25 + [(11 - 9) / (22 - 9 - 10)] × 5 = 25 + (2/3) × 5 = 25 + 3.33 = 28.33.",
    explanationHi:
      "अधिकतम बारंबारता f₁ = 11 वर्ग अंतराल 25–30 में है।\nइसलिए l = 25, h = 5, f₀ = 9, f₂ = 10।\nबहुलक = 25 + [(11 - 9) / (22 - 9 - 10)] × 5 = 25 + 10/3 = 28.33।",
    commonMistakeEn:
      "Remember the mode must lie inside the modal class (25–30)! Options A (35.25), B (40.25), and C (30.33) all fall outside 25–30.",
    commonMistakeHi:
      "बहुलक हमेशा बहुलक वर्ग (25–30) के भीतर ही होना चाहिए। बाकी तीनों विकल्प (35.25, 40.25, 30.33) इस सीमा से बाहर हैं।",
  },
  Q19: {
    answer: "C",
    topic: "Arithmetic",
    formula: "Remaining = Initial × (1 - x/Initial)ⁿ",
    explanationEn:
      "Initial milk = 40 L. Removed each time = 4 L (fraction removed = 4/40 = 1/10).\n'Performed two more times' means total n = 1 + 2 = 3 operations.\nRemaining milk = 40 × (1 - 1/10)³ = 40 × (9/10)³ = 40 × 729/1000 = 29.16 L.",
    explanationHi:
      "प्रारंभिक दूध = 40 ली। हर बार निकाला गया = 4 ली (1/10 भाग)।\n'दो बार और दोहराई गई' का अर्थ कुल 1 + 2 = 3 बार प्रक्रिया हुई।\nशेष दूध = 40 × (9/10)³ = 40 × 729/1000 = 29.16 ली।",
    commonMistakeEn:
      "Using n = 2 instead of n = 3 (missing the words 'two MORE times'!), or subtracting 4 × 3 = 12 L linearly (= 28 L).",
    commonMistakeHi:
      "'दो बार और दोहराई गई' में कुल n = 3 बार होता है (2 बार नहीं)। साथ ही सीधे 4×3 = 12 ली घटाना गलत है क्योंकि हर बार मिश्रण निकाला जाता है।",
  },
  Q20: {
    answer: "C",
    topic: "Statistics",
    formula: "Median (odd n) = ((n+1)/2)-th term after sorting",
    explanationEn:
      "First sort the data in ascending order: 25, 27, 29, 30, 32, 33, 35.\nThere are n = 7 values, so median = 4th value = 30.",
    explanationHi:
      "पहले आँकड़ों को आरोही क्रम में लिखें: 25, 27, 29, 30, 32, 33, 35।\nयहाँ n = 7 (विषम) है, अतः माध्यिका = चौथा पद = 30।",
    commonMistakeEn:
      "Finding the middle number of the unsorted list (27 — option B is a trap!) without sorting first.",
    commonMistakeHi:
      "बिना आरोही क्रम में सजाए बीच की संख्या (27) उठा लेना सबसे आम गलती है।",
  },
  Q21: {
    answer: "D",
    topic: "Arithmetic",
    formula: "Chain rule / unitary method",
    explanationEn:
      "1 kg rice = 180 / 3 = ₹60.\n5 kg pulses = 8 kg rice = 8 × 60 = ₹480 ⇒ 1 kg pulses = ₹96.\n2 kg tea = 15 kg pulses = 15 × 96 = ₹1,440 ⇒ 1 kg tea = ₹720.\n6 kg walnuts = 3 kg tea = 3 × 720 = ₹2,160.\n10 kg walnuts = (2,160 / 6) × 10 = 360 × 10 = ₹3,600.",
    explanationHi:
      "1 किग्रा चावल = 180/3 = ₹60।\n5 किग्रा दाल = 8 × 60 = ₹480 ⇒ 1 किग्रा दाल = ₹96।\n2 किग्रा चाय = 15 × 96 = ₹1,440 ⇒ 1 किग्रा चाय = ₹720।\n6 किग्रा अखरोट = 3 × 720 = ₹2,160 ⇒ 1 किग्रा = ₹360।\n10 किग्रा अखरोट = 360 × 10 = ₹3,600।",
    commonMistakeEn:
      "Slipping on one ratio inversion in the chain. Writing a single fraction: 10 × (60 × 8/5 × 15/2 × 3/6) = 3,600 avoids intermediate mistakes.",
    commonMistakeHi:
      "श्रृंखला में किसी एक अनुपात को उलटा कर देने से गलती होती है। एक ही लाइन में गुणा करें: 10 × (60 × 8/5 × 15/2 × 3/6) = ₹3,600।",
  },
  Q22: {
    answer: "C",
    topic: "Geometry",
    formula: "n = 360° / exterior angle; Diagonals = n(n - 3) / 2",
    explanationEn:
      "Number of sides n = 360° / 18° = 20.\nNumber of diagonals = n(n - 3)/2 = (20 × 17)/2 = 10 × 17 = 170.",
    explanationHi:
      "भुजाओं की संख्या n = 360° / 18° = 20।\nविकर्णों की संख्या = n(n - 3)/2 = (20 × 17)/2 = 170।",
    commonMistakeEn:
      "Forgetting to divide by 2 or mistakenly computing n(n-1)/2 (190) instead of n(n-3)/2 (170).",
    commonMistakeHi:
      "विकर्णों के सूत्र में n(n-3)/2 होता है, n(n-1)/2 नहीं। साथ ही 2 से भाग देना न भूलें।",
  },
  Q23: {
    answer: "C",
    topic: "Geometry",
    formula: "Sum of interior angles = (n - 2) × 180°; Diagonals = n(n - 3)/2",
    explanationEn:
      "(n - 2) × 180° = 2700° ⇒ n - 2 = 15 ⇒ n = 17.\nDiagonals = 17 × (17 - 3) / 2 = (17 × 14) / 2 = 17 × 7 = 119.",
    explanationHi:
      "(n - 2) × 180° = 2700° ⇒ n - 2 = 15 ⇒ n = 17।\nविकर्णों की संख्या = 17 × (17 - 3)/2 = 17 × 7 = 119।",
    commonMistakeEn:
      "Forgetting to add 2 after dividing 2700 by 180 (taking n = 15 instead of n = 17).",
    commonMistakeHi:
      "2700/180 = 15 मिलने के बाद 2 जोड़कर n = 17 निकालना न भूलें।",
  },
  Q24: {
    answer: "A",
    topic: "Geometry",
    formula: "Interior angle = 180° - 360°/n; Diagonals = n(n - 3)/2",
    explanationEn:
      "Exterior angle of a regular decagon (10 sides) = 360°/10 = 36°.\nInterior angle of decagon = 180° - 36° = 144°.\nInterior angle of target polygon = (15/16) × 144° = 15 × 9° = 135°.\nIts exterior angle = 180° - 135° = 45° ⇒ n = 360°/45° = 8 (octagon).\nDiagonals = 8 × 5 / 2 = 20.",
    explanationHi:
      "सम दशभुज का बाह्य कोण = 360°/10 = 36°, अतः अंतः कोण = 144°।\nअभीष्ट बहुभुज का अंतः कोण = (15/16) × 144° = 135°।\nबाह्य कोण = 180° - 135° = 45° ⇒ n = 360°/45° = 8।\nविकर्णों की संख्या = 8 × 5 / 2 = 20।",
    commonMistakeEn:
      "Applying 15/16 to the exterior angle instead of the interior angle, or confusing number of diagonals of an octagon (20) with a heptagon (14).",
    commonMistakeHi:
      "15/16 को बाह्य कोण पर लगाने की गलती न करें — यह अंतः कोण का 15/16 है। साथ ही अष्टभुज (n=8) के विकर्ण 20 होते हैं।",
  },
  Q25: {
    answer: "C",
    topic: "Mensuration",
    formula: "Square pyramid TSA = a² + (1/2) × (4a) × l, where l = √(h² + (a/2)²)",
    explanationEn:
      "Base side a = 8 cm ⇒ Base area = 8² = 64 cm².\nHeight h = 3 cm, apothem (a/2) = 4 cm.\nSlant height l = √(3² + 4²) = 5 cm (3-4-5 triplet).\nLateral surface area = (1/2) × perimeter × l = (1/2) × 32 × 5 = 80 cm².\nTotal Surface Area = 64 + 80 = 144 cm².",
    explanationHi:
      "वर्गाकार आधार की भुजा a = 8 सेमी ⇒ आधार क्षेत्रफल = 64 सेमी²।\nऊँचाई h = 3 सेमी और a/2 = 4 सेमी ⇒ तिर्यक ऊँचाई l = √(3² + 4²) = 5 सेमी।\nपार्श्व पृष्ठीय क्षेत्रफल = (1/2) × 32 × 5 = 80 सेमी²।\nसंपूर्ण पृष्ठीय क्षेत्रफल = 64 + 80 = 144 सेमी²।",
    commonMistakeEn:
      "Using the pyramid height h = 3 directly in lateral surface area instead of slant height l = 5, or forgetting to add the base area (64 cm²).",
    commonMistakeHi:
      "पार्श्व क्षेत्रफल में सीधी ऊँचाई (3 सेमी) के बजाय तिर्यक ऊँचाई (5 सेमी) का उपयोग करें, और अंत में आधार का क्षेत्रफल (64) जोड़ना न भूलें।",
  },
  Q26: {
    answer: "A",
    topic: "Algebra",
    formula: "√(n(n+1) - √(n(n+1) - ...)) = n",
    explanationEn:
      "Let x = √(20 - x) ⇒ x² + x - 20 = 0 ⇒ (x + 5)(x - 4) = 0.\nSince x > 0, x = 4.\nShortcut: Factor 20 into consecutive integers 4 × 5. With minus signs, take the smaller factor = 4.",
    explanationHi:
      "मान लें x = √(20 - x) ⇒ x² + x - 20 = 0 ⇒ (x + 5)(x - 4) = 0।\nचूँकि x > 0, इसलिए x = 4।\nशॉर्टकट: 20 = 4 × 5। ऋणात्मक चिह्न होने पर छोटा गुणनखंड (4) उत्तर होता है।",
    commonMistakeEn:
      "Picking the larger factor 5 (option C trap!), which is the answer when the signs are '+' instead of '-'.",
    commonMistakeHi:
      "बड़ा गुणनखंड (5) तब लिया जाता है जब बीच में '+' चिह्न हो। '-' होने पर छोटा गुणनखंड (4) चुनें।",
  },
  Q27: {
    answer: "A",
    topic: "Arithmetic",
    formula: "Speed of boat in still water = (Downstream + Upstream) / 2",
    explanationEn:
      "Downstream speed d = 35 / 2 = 17.5 km/h.\nUpstream speed u = 35 / 7 = 5 km/h.\nSpeed of boat in still water = (17.5 + 5) / 2 = 22.5 / 2 = 11.25 km/h.",
    explanationHi:
      "अनुकूल चाल = 35 / 2 = 17.5 किमी/घंटा।\nप्रतिकूल चाल = 35 / 7 = 5 किमी/घंटा।\nशांत जल में नाव की चाल = (17.5 + 5) / 2 = 11.25 किमी/घंटा।",
    commonMistakeEn:
      "Computing (d - u)/2 = 6.25 (that is river speed) or forgetting to divide d + u by 2.",
    commonMistakeHi:
      "(d - u)/2 धारा की चाल होती है और (d + u)/2 नाव की चाल। 2 से भाग देना न भूलें।",
  },
  Q28: {
    answer: "D",
    topic: "Geometry",
    formula: "Angle in semicircle = 90°; Angles in same segment are equal",
    explanationEn:
      "Since BC is the diameter, ∠BAC = 90°.\nIn right triangle ABC: ∠ABC = 90° - ∠BCA = 90° - 19° = 71°.\nAngles subtended by chord CD in the same segment are equal: ∠CBD = ∠CAD = 32°.\nSo ∠ABD = ∠ABC - ∠CBD = 71° - 32° = 39°.\nAngles subtended by chord AD in the same segment are equal: ∠ACD = ∠ABD = 39°.",
    explanationHi:
      "चूँकि BC व्यास है, ∠BAC = 90°।\nΔABC में ∠ABC = 90° - 19° = 71°।\nएक ही चाप CD द्वारा बने कोण बराबर: ∠CBD = ∠CAD = 32°।\nअतः ∠ABD = 71° - 32° = 39°।\nअब एक ही चाप AD द्वारा बने कोण बराबर: ∠ACD = ∠ABD = 39°।",
    commonMistakeEn:
      "Adding 19° + 32° = 51° or assuming opposite angles add directly to 90° instead of tracking the chords CD and AD in the same segment.",
    commonMistakeHi:
      "एक ही वृत्तखंड (चाप) के कोण बराबर होने के नियम को ठीक से लागू करें; BC व्यास होने से ∠BAC = 90° और ∠BDC = 90° दोनों का प्रयोग किया जा सकता है।",
  },
  Q29: {
    answer: "D",
    topic: "Probability",
    formula: "P(contradict) = P(A)·P(B') + P(A')·P(B)",
    explanationEn:
      "P(A truth) = 5/7 ⇒ P(A lie) = 2/7.\nP(B truth) = 8/9 ⇒ P(B lie) = 1/9.\nThey contradict when one tells the truth and the other lies:\n= (5/7)(1/9) + (2/7)(8/9) = 5/63 + 16/63 = 21/63 = 1/3.",
    explanationHi:
      "A सच = 5/7, A झूठ = 2/7; B सच = 8/9, B झूठ = 1/9।\nखंडन की प्रायिकता = (A सच, B झूठ) + (A झूठ, B सच)\n= (5/7)(1/9) + (2/7)(8/9) = (5 + 16)/63 = 21/63 = 1/3।",
    commonMistakeEn:
      "Counting only one case (either A true/B false OR A false/B true) instead of summing both cases.",
    commonMistakeHi:
      "दोनों स्थितियों (A सच/B झूठ और A झूठ/B सच) को जोड़ना आवश्यक है। केवल एक स्थिति लेने पर उत्तर गलत होगा।",
  },
  Q30: {
    answer: "D",
    topic: "Arithmetic",
    formula: "New weight = Replaced weight + (n × change in average)",
    explanationEn:
      "Average weight of 3 men increased by 4 kg ⇒ total weight increased by 3 × 4 = 12 kg.\nReplaced man's weight = 100 kg.\nNew man's weight = 100 + 12 = 112 kg.",
    explanationHi:
      "3 व्यक्तियों का औसत 4 किग्रा बढ़ा ⇒ कुल वजन में वृद्धि = 3 × 4 = 12 किग्रा।\nनए व्यक्ति का वजन = 100 + 12 = 112 किग्रा।",
    commonMistakeEn:
      "Adding only the average increase 4 kg (100 + 4 = 104 kg — option C trap!) instead of multiplying by 3 people.",
    commonMistakeHi:
      "केवल औसत वृद्धि (4 किग्रा) जोड़कर 104 किग्रा टिक करना सबसे सामान्य जाल है; कुल 3 व्यक्तियों के लिए 3×4 = 12 किग्रा जोड़ना होगा।",
  },
};
