import "server-only";
import type { SolutionEntry } from "./solutionsPart1";

export const SOLUTIONS_PRACTISE_03: Record<string, SolutionEntry> = {
  Q1: {
    answer: "A",
    topic: "Arithmetic",
    formula: "Time = Distance / Speed",
    explanationEn:
      "Let the total distance be 3x km.\nFirst part: x / 30 hours. Remaining 2x km at 40 km/h: 2x / 40 = x / 20 hours.\nTotal time: x/30 + x/20 = 12 ⇒ (2x + 3x)/60 = 12 ⇒ 5x = 720 ⇒ x = 144.\nTotal distance = 3x = 432 km.",
    explanationHi:
      "मान लें कुल दूरी 3x km है।\nपहला भाग: x/30 घंटे। शेष 2x km, 40 km/h पर: x/20 घंटे।\nx/30 + x/20 = 12 ⇒ 5x/60 = 12 ⇒ x = 144।\nकुल दूरी = 432 km।",
    commonMistakeEn:
      "Averaging 30 and 40 to 35 km/h and multiplying by 12 gives 420, which is not an option and is wrong because the two parts are unequal distances, not equal times.",
    commonMistakeHi:
      "30 और 40 का औसत 35 लेकर 35 × 12 = 420 करना गलत है, क्योंकि दूरियाँ बराबर नहीं हैं, समय बराबर नहीं।",
  },
  Q2: {
    answer: "D",
    topic: "Arithmetic",
    formula: "Work rate of A+B+C = average of pairwise rates",
    explanationEn:
      "AB = 12.5 days, BC = 18.75 days, CA = 15 days.\n2(A+B+C) = 1/12.5 + 1/18.75 + 1/15 = 0.08 + 0.05333 + 0.06667 = 0.20.\nSo A+B+C finish in 10 days. C’s rate = 1/10 − 1/12.5 = 0.02, so C takes 50 days.\nD is 40% as efficient as C ⇒ D’s rate = 0.008.\nA+B+C+D rate = 0.108 ⇒ days = 1/0.108 = 1000/108 = 250/27 = 9 7/27.",
    explanationHi:
      "A+B+C की दर = 1/10। C की दर = 1/50। D, C का 40% है ⇒ दर 0.008।\nचारों की दर = 0.108 ⇒ दिन = 250/27 = 9 7/27।",
    commonMistakeEn:
      "Using 12.5, 18.75 and 15 directly without converting 18.75 to 75/4, or taking D as 40% of the combined A+B+C rate instead of 40% of C.",
    commonMistakeHi:
      "D को पूरे A+B+C का 40% मान लेना गलत है; D केवल C का 40% कुशल है।",
  },
  Q3: {
    answer: "D",
    topic: "Arithmetic",
    formula: "If A is 42% more than B, then A : B = 142 : 100",
    explanationEn:
      "Total votes = 6050. Lalit = 8% of 6050 = 484.\nKamal got 42% more than Hari + Lalit, so Kamal : (Hari + Lalit) = 142 : 100 = 71 : 50.\nHari + Lalit = 6050 × 50 / 121 = 2500.\nHari = 2500 − 484 = 2016.",
    explanationHi:
      "ललित = 6050 का 8% = 484। कमल : (हरि + ललित) = 142 : 100।\nहरि + ललित = 2500 ⇒ हरि = 2500 − 484 = 2016।",
    commonMistakeEn:
      "Taking Kamal as 42% of the total instead of 42% more than Hari and Lalit combined.",
    commonMistakeHi:
      "कमल को कुल वोटों का 42% मान लेना गलत है; उसे हरि+ललित से 42% अधिक वोट मिले।",
  },
  Q4: {
    answer: "B",
    topic: "Arithmetic",
    formula: "Half-yearly CI: rate becomes r/2, time becomes 2t",
    explanationEn:
      "Amount = 10,000 + 4,641 = 14,641.\n10,000 = 10^4 and 14,641 = 11^4, so the half-yearly multiplier is 11/10 for 4 half-years.\nHalf-yearly rate = 10%, annual rate = 20%. Time = 4 half-years = 2 years.",
    explanationHi:
      "मिश्रधन = 14,641। 10^4 → 11^4 ⇒ 4 अर्धवर्ष। समय = 2 वर्ष।",
    commonMistakeEn:
      "Reading 4 half-years as 4 years. The question asks for years, so the answer is 2.",
    commonMistakeHi:
      "4 अर्धवर्ष को 4 वर्ष समझ लेना सामान्य गलती है। सही समय 2 वर्ष है।",
  },
  Q5: {
    answer: "D",
    topic: "Algebra",
    formula: "Solve the linear pair, then add the unit prices",
    explanationEn:
      "2p + 3q = 55 and 7p + 2q = 65.\nMultiply the first by 2 and the second by 3: 4p + 6q = 110, 21p + 6q = 195.\nSubtract: 17p = 85 ⇒ p = 5. Then 2(5) + 3q = 55 ⇒ q = 15.\nOne pencil + one pen = 20.",
    explanationHi:
      "2p + 3q = 55, 7p + 2q = 65 ⇒ पेंसिल = ₹5, पेन = ₹15। योग = ₹20।",
    commonMistakeEn:
      "Stopping after finding only the pen or only the pencil. The question asks for the total of one pen and one pencil.",
    commonMistakeHi:
      "केवल पेन या केवल पेंसिल का मूल्य चुनना गलत है; एक पेन और एक पेंसिल का योग पूछा गया है।",
  },
  Q6: {
    answer: "D",
    topic: "Statistics",
    formula: "Mode = most frequent value; bimodal data has two modes",
    explanationEn:
      "The marks 13 and 15 each appear twice; every other value appears once.\nThe data is bimodal with modes 13 and 15.\nProduct of the modes = 13 × 15 = 195.",
    explanationHi:
      "13 और 15 दोनों दो-दो बार आए हैं। बहुलक 13 और 15 हैं। गुणनफल = 195।",
    commonMistakeEn:
      "Picking only one mode, or multiplying the two highest marks 22 and 24.",
    commonMistakeHi:
      "केवल एक बहुलक लेना, या सबसे बड़े अंक 22 और 24 को गुणा करना गलत है।",
  },
  Q7: {
    answer: "B",
    topic: "Statistics",
    formula: "Mode = l + [(f1 − f0) / (2f1 − f0 − f2)] × h",
    explanationEn:
      "48.5 = 46.5 + [(34 − 32) / (2×34 − 32 − 25)] × h\n2 = (2 / 11) × h ⇒ h = 11.",
    explanationHi:
      "48.5 = 46.5 + (2/11)h ⇒ h = 11।",
    commonMistakeEn:
      "Using (f1 − f0) / (f1 − f0 − f2) or forgetting that 2f1 − f0 − f2 = 68 − 32 − 25 = 11.",
    commonMistakeHi:
      "हर में 2f1 भूल जाना या 11 के बजाय कोई और मान लेना गलत उत्तर देता है।",
  },
  Q8: {
    answer: "A",
    topic: "Algebra",
    formula: "If all were humans: legs = 2 × heads; each monkey adds 2 extra legs",
    explanationEn:
      "Heads = 54, so if everyone were human there would be 108 legs.\nActual legs = 148, extra legs = 40. Each monkey contributes 2 extra legs.\nMonkeys = 40 / 2 = 20.",
    explanationHi:
      "यदि सभी मनुष्य होते तो पैर = 108। अतिरिक्त पैर = 40 ⇒ बंदर = 20।",
    commonMistakeEn:
      "Dividing extra legs by 4, or reporting the number of humans (34) instead of monkeys.",
    commonMistakeHi:
      "मनुष्यों की संख्या 34 चुन लेना गलत है; प्रश्न में बंदरों की संख्या पूछी गई है।",
  },
  Q9: {
    answer: "D",
    topic: "Probability",
    formula: "P(A′ ∪ B′) = 1 − P(A ∩ B); odds against B = P(B′) / P(B)",
    explanationEn:
      "P(A ∩ B) = 1 − 13/27 = 14/27.\nP(B) = P(A ∪ B) − P(A) + P(A ∩ B) = 5/9 − 11/18 + 14/27 = 25/54.\nP(B′) = 29/54. Odds against B = 29/25.",
    explanationHi:
      "P(A ∩ B) = 14/27। P(B) = 25/54। B के प्रतिकूल संयोगानुपात = 29/25।",
    commonMistakeEn:
      "Reporting odds in favour (25/29) or using P(A′ ∪ B′) as P(A′ ∪ B) . The source option text was OCR-noisy; the computed odds against B are 29/25.",
    commonMistakeHi:
      "प्रतिकूल की जगह अनुकूल अनुपात 25/29 चुन लेना गलत है।",
  },
  Q10: {
    answer: "C",
    topic: "Trigonometry",
    formula: "tan θ = height / distance; distances add to the road width",
    explanationEn:
      "Let height be h. Distances from the point to the pillars are 5h/2 and 5h/3.\n5h/2 + 5h/3 = 150 ⇒ 25h/6 = 150 ⇒ h = 36 m.",
    explanationHi:
      "दूरियाँ 5h/2 और 5h/3 हैं। योग 150 ⇒ h = 36 m।",
    commonMistakeEn:
      "Using only one pillar, or treating tan x and tan y as the angles themselves.",
    commonMistakeHi:
      "केवल एक खंभे की दूरी लेना, या tan x और tan y को कोण मान लेना गलत है।",
  },
  Q11: {
    answer: "A",
    topic: "Trigonometry",
    formula: "tan 60° = opposite / adjacent = √3",
    explanationEn:
      "The difference in heights equals 50√3 × tan 60° = 50√3 × √3 = 150 m.\nTower height = building height + 150 = 10 + 150 = 160 m.",
    explanationHi:
      "ऊँचाई का अंतर = 50√3 × √3 = 150 m। टावर = 10 + 150 = 160 m।",
    commonMistakeEn:
      "Stopping at 150 m and forgetting to add the 10 m building.",
    commonMistakeHi:
      "150 m पर रुक जाना और 10 m इमारत जोड़ना भूल जाना सामान्य गलती है।",
  },
  Q12: {
    answer: "A",
    topic: "Statistics",
    formula: "New average from total weight",
    explanationEn:
      "Let the average of all 14 persons be x. The 14th person weighs x + 39.\n13 × 78 + (x + 39) = 14x ⇒ 1053 = 13x ⇒ x = 81.\n14th person = 81 + 39 = 120 kg.",
    explanationHi:
      "14 का औसत x हो तो 14वाँ व्यक्ति x+39 kg है। 13×78 + x + 39 = 14x ⇒ x = 81 ⇒ वजन = 120 kg।",
    commonMistakeEn:
      "Adding 39 to 78 and answering 117, which is not even an option, or using 13 people in the final average.",
    commonMistakeHi:
      "78 में सीधे 39 जोड़ देना गलत है; पहले 14 व्यक्तियों का औसत निकालना होगा।",
  },
  Q13: {
    answer: "C",
    topic: "Number System",
    formula: "BODMAS: convert every ÷ into × reciprocal",
    explanationEn:
      "36/45 ÷ 24/25 = 4/5 × 25/24 = 5/6. Then (1/6) × (5/6) = 5/36.\n12/21 × 14/15 ÷ 24/45 = 4/7 × 14/15 × 45/24 = 1.\nInside the braces: 5/36 − 1 = −31/36.\n1/8 − 31/36 + 27/36 = 1/8 − 4/36 = 1/8 − 1/9 = 1/72.\nNote: the class-notes OCR wrote 12/2! instead of 12/21; the official expression uses 12/21.",
    explanationHi:
      "सरल करने पर मान 1/72 आता है। स्रोत OCR में 12/2! लिखा था; सही व्यंजक में 12/21 है।",
    commonMistakeEn:
      "Evaluating the OCR form with 12/2!, which does not match any option cleanly. Use 12/21 as in the official paper.",
    commonMistakeHi:
      "OCR वाले 12/2! से गणना न करें; आधिकारिक प्रश्न में 12/21 है।",
    ocrDetail: {
      en: "The class notes OCR wrote (12/2!). The official SSC CGL 2023 question uses (12/21), which evaluates to 1/72.",
      hi: "कक्षा नोट्स के OCR में (12/2!) लिखा था। आधिकारिक प्रश्न में (12/21) है, जिसका मान 1/72 है।",
    },
  },
  Q14: {
    answer: "D",
    topic: "Geometry",
    formula: "Isosceles triangle: base angles are equal",
    explanationEn:
      "Square BCDE sitting under equilateral ABC means AB = BE and ∠ABE = 60° + 90° = 150°.\nTriangle ABE is isosceles with vertex 150°, so each base angle is 15°.\n∠EAB + 3∠AEB = 15° + 45° = 60°.",
    explanationHi:
      "∠ABE = 150°। त्रिभुज ABE में आधार कोण 15° हैं। 15° + 3×15° = 60°।",
    commonMistakeEn:
      "Treating BE as a diagonal of the square. In cyclic order BCDE, BE is a side, so AB = BE.",
    commonMistakeHi:
      "BE को वर्ग का विकर्ण मान लेना गलत है; BCDE क्रम में BE भुजा है।",
  },
  Q15: {
    answer: "C",
    topic: "Arithmetic",
    formula: "Equivalent discount = 1 − (1−d1)(1−d2)(1−d3)",
    explanationEn:
      "Remaining fraction = 0.80 × 0.65 × 0.90 = 0.468.\nEquivalent discount = 1 − 0.468 = 0.532 = 53.2%.",
    explanationHi:
      "शेष भाग = 0.8 × 0.65 × 0.9 = 0.468। एकल छूट = 53.2%।",
    commonMistakeEn:
      "Adding the discounts 20 + 35 + 10 = 65%, which overstates the combined discount.",
    commonMistakeHi:
      "छूटों को सीधे जोड़कर 65% लिखना गलत है।",
  },
  Q16: {
    answer: "A",
    topic: "Arithmetic",
    formula: "Profit share ∝ investment when time is equal",
    explanationEn:
      "Investment ratio = 3 : 5. First profit ₹6,00,000 ⇒ A gets ₹2,25,000 and B gets ₹3,75,000.\nNew capitals: 2,75,000 and 4,25,000 = 11 : 17.\nA’s share of ₹4,20,000 = 11/28 × 4,20,000 = ₹1,65,000.\nThe class-notes OCR wrote the first profit as 60,000; the official paper uses 6,00,000.",
    explanationHi:
      "पहला लाभ 3:5 में बँटता है। नया अनुपात 11:17। A का हिस्सा = ₹1,65,000। OCR में लाभ 60,000 लिखा था; सही मान ₹6,00,000 है।",
    commonMistakeEn:
      "Using ₹60,000 from the OCR notes. With ₹6,00,000 the official answer is ₹1,65,000.",
    commonMistakeHi:
      "OCR वाले ₹60,000 से गणना न करें। सही लाभ ₹6,00,000 है।",
    ocrDetail: {
      en: "Source OCR recorded the first-year profit as 60,000. The official question uses ₹6,00,000, which produces option A.",
      hi: "स्रोत OCR में पहले वर्ष का लाभ 60,000 लिखा था। आधिकारिक प्रश्न में ₹6,00,000 है, जिससे विकल्प A आता है।",
    },
  },
  Q17: {
    answer: "C",
    topic: "Algebra",
    formula: "a² − b² = (a − b)(a + b)",
    explanationEn:
      "A = (33 × 83) / (9 × 83) = 11/3.\nB = (11 × 41) / (41 × 71) = 11/71.\n1/B − 20/A = 71/11 − 60/11 = 1.",
    explanationHi:
      "A = 11/3, B = 11/71। 1/B − 20/A = 1।",
    commonMistakeEn:
      "Computing A and B by squaring first without using the difference-of-squares identity, which invites arithmetic slips.",
    commonMistakeHi:
      "a² − b² सर्वसमिका के बिना वर्ग निकालने से गणना में गलती हो सकती है।",
  },
  Q18: {
    answer: "D",
    topic: "Number System",
    formula: "Divisible by 24 ⇒ divisible by 8 and by 3",
    explanationEn:
      "Last three digits 9q4 must be divisible by 8, so q is 0, 4 or 8.\nDigit sum 15 + p + q must be divisible by 3, so p + q is a multiple of 3.\nFor the greatest product pq: q = 8 and p = 7 ⇒ 56.",
    explanationHi:
      "8 से भाग के लिए q = 0, 4, 8। 3 से भाग के लिए p+q, 3 का गुणज। अधिकतम गुणनफल 7 × 8 = 56।",
    commonMistakeEn:
      "Reading pq as the two-digit number 10p + q. The options 32, 42, 56, 68 match products, and the notes also take p × q.",
    commonMistakeHi:
      "pq को दो अंकों की संख्या 10p+q मानना गलत है; यहाँ गुणनफल p×q पूछा गया है।",
  },
  Q19: {
    answer: "A",
    topic: "Geometry",
    formula: "A chord cannot exceed the diameter: chord ≤ 2r",
    explanationEn:
      "The longest chord is the diameter. So 20.5 ≤ 2r ⇒ r ≥ 10.25 cm.",
    explanationHi:
      "सबसे लंबी जीवा व्यास होती है। 20.5 ≤ 2r ⇒ r ≥ 10.25।",
    commonMistakeEn:
      "Choosing r > 10.25, which excludes the diameter case where the chord is exactly 20.5 cm.",
    commonMistakeHi:
      "r > 10.25 चुनने पर वह स्थिति छूट जाती है जब जीवा स्वयं व्यास हो।",
  },
  Q20: {
    answer: "C",
    topic: "Arithmetic",
    formula: "Track spirit and water separately after each transfer",
    explanationEn:
      "Start: spirit 35 L, water 45 L.\nAfter 20 L to B and topping A with 20 L water: A has spirit 26.25 L and water 53.75 L.\nThen 32 L from A to B leaves B with spirit 19.25 L and water 32.75 L.\nWater : spirit in B = 32.75 : 19.25 = 131 : 77.",
    explanationHi:
      "अंत में B में पानी : स्पिरिट = 131 : 77।",
    commonMistakeEn:
      "Reporting spirit : water (77 : 131) even though the question asks for water to spirit.",
    commonMistakeHi:
      "प्रश्न पानी : स्पिरिट पूछता है, स्पिरिट : पानी नहीं।",
  },
  Q21: {
    answer: "B",
    topic: "Probability",
    formula: "With replacement, multiply independent probabilities",
    explanationEn:
      "P(Jack) = 4/52, P(black) = 26/52, P(even-numbered card) = 20/52 because 2, 4, 6, 8, 10 appear in each of 4 suits.\nProduct = 5/338.",
    explanationHi:
      "(4/52) × (26/52) × (20/52) = 5/338।",
    commonMistakeEn:
      "Counting only 2–10 as numbered cards but forgetting there are 5 even numbers per suit, or treating face cards as even.",
    commonMistakeHi:
      "सम संख्या वाले पत्ते 20 होते हैं (2,4,6,8,10 × 4 रंग)। फेस कार्ड को सम न गिनें।",
  },
  Q22: {
    answer: "D",
    topic: "Arithmetic",
    formula: "SI = P × R × T / 100",
    explanationEn:
      "x = 2800 × 10 × 3 / 100 = 840.\n1736 = 6200 × 14 × y / 100 ⇒ 1736 = 868y ⇒ y = 2.\nx/y = 840 / 2 = 420.",
    explanationHi:
      "x = 840, y = 2 ⇒ x/y = 420।",
    commonMistakeEn:
      "Answering x = 840, which is not among the options. The question asks for x/y.",
    commonMistakeHi:
      "केवल x = 840 निकालकर रुकना गलत है; x/y = 420 पूछा गया है।",
  },
  Q23: {
    answer: "C",
    topic: "Arithmetic",
    formula: "Effective CP and SP scale inversely with the false weight",
    explanationEn:
      "B pays ₹180 for 950 g, but sells at ₹180 for 750 g.\nProfit % = (950 / 750 − 1) × 100 = 26.67%.",
    explanationHi:
      "लाभ % = (950/750 − 1) × 100 = 26.67%।",
    commonMistakeEn:
      "Using 1000 g on one side of the ratio, or computing (950 − 750) / 750 = 26.67% but then rounding to 26.7 or 27.",
    commonMistakeHi:
      "अंतर को 1000 से भाग देना गलत है; सही आधार 750 g है।",
  },
};
