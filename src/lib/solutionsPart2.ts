import "server-only";
import type { SolutionEntry } from "./solutionsPart1";

export const SOLUTIONS_PART_2: Record<string, SolutionEntry> = {
  Q31: {
    answer: "A",
    topic: "Statistics",
    formula: "SD = √[ Σ(xᵢ - μ)² / N ]",
    explanationEn:
      "Data: 5, 3, 4, 7 (N = 4).\nMean μ = (5 + 3 + 4 + 7)/4 = 19/4 = 4.75.\nSquared deviations:\n(5 - 4.75)² = 0.0625\n(3 - 4.75)² = 3.0625\n(4 - 4.75)² = 0.5625\n(7 - 4.75)² = 5.0625\nSum = 8.75 ⇒ Variance = 8.75 / 4 = 2.1875.\nStandard Deviation = √2.1875 ≈ 1.479 ≈ 1.48.",
    explanationHi:
      "आँकड़े: 5, 3, 4, 7 (N = 4)।\nमाध्य μ = (5+3+4+7)/4 = 19/4 = 4.75।\nविचलनों के वर्गों का योग = 0.0625 + 3.0625 + 0.5625 + 5.0625 = 8.75।\nप्रसरण (Variance) = 8.75/4 = 2.1875।\nमानक विचलन (SD) = √2.1875 ≈ 1.48।",
    commonMistakeEn:
      "Stopping at variance (2.19) without taking the square root, or confusing the sample denominator (N - 1 = 3) with population denominator (N = 4) used in SSC exams.",
    commonMistakeHi:
      "प्रसरण (2.1875) निकालने के बाद वर्गमूल लेना न भूलें। SSC परीक्षाओं में हमेशा N से भाग देकर जनसंख्या मानक विचलन निकाला जाता है।",
    ocrDetail: {
      en: "Note: The handwritten OCR string in the source JSON accidentally labeled the mean (19/4 = 4.75) as 'variance'. True variance is 2.1875 and √2.1875 = 1.48.",
      hi: "सूचना: मूल JSON के हस्तलिखित OCR नोट में माध्य (19/4 = 4.75) को गलती से 'variance' लिख दिया गया था। सही प्रसरण 2.1875 और SD = 1.48 है।",
    },
  },
  Q32: {
    answer: "D",
    topic: "Arithmetic",
    formula: "Deviation method: New Avg = Old Avg + (Sum of surplus/deficit) / Remaining count",
    explanationEn:
      "Total sum of 20 numbers = 20 × 32 = 640.\nRemove 29 and 31 (sum = 60). Remaining sum = 640 - 60 = 580.\nRemaining numbers = 18 ⇒ Average = 580 / 18 = 290 / 9 = 32.22.\nDeviation shortcut: 29 (-3) and 31 (-1) leave a +4 surplus for 18 numbers ⇒ 32 + 4/18 = 32.22.",
    explanationHi:
      "20 संख्याओं का योग = 20 × 32 = 640।\n29 और 31 का योग = 60 घटाने पर शेष योग = 580।\nशेष 18 संख्याओं का औसत = 580/18 = 32.22।\n(शॉर्टकट: 32 + (3+1)/18 = 32 + 0.22 = 32.22।)",
    commonMistakeEn:
      "Dividing the remaining sum by 20 instead of 18, or subtracting 4/18 instead of adding it (removing numbers below the mean RAISES the average!).",
    commonMistakeHi:
      "औसत (32) से छोटी संख्याएँ (29, 31) निकालने पर शेष का औसत हमेशा बढ़ता है, घटता नहीं। साथ ही 18 से भाग देना सुनिश्चित करें।",
  },
  Q33: {
    answer: "A",
    topic: "Trigonometry",
    formula: "cos(180° - θ) = -cos θ",
    explanationEn:
      "120° lies in the 2nd quadrant where cosine is negative.\ncos 120° = cos(180° - 60°) = -cos 60° = -1/2 = -0.5.",
    explanationHi:
      "120° द्वितीय चतुर्थांश में है, जहाँ cos ऋणात्मक होता है।\ncos 120° = cos(180° - 60°) = -cos 60° = -1/2 = -0.5।",
    commonMistakeEn:
      "Forgetting the negative sign in Quadrant II (picking +0.5, option D trap!). Remember ASTC: All, Sin, Tan, Cos.",
    commonMistakeHi:
      "द्वितीय चतुर्थांश में केवल sin और cosec धनात्मक होते हैं, cos ऋणात्मक होता है — '+' चिह्न (0.5) चुनने की गलती न करें।",
  },
  Q34: {
    answer: "D",
    topic: "Mensuration",
    formula: "Area of trapezium = (1/2) × (a + b) × h",
    explanationEn:
      "Let parallel sides be a and b with a - b = 12, height h = 60 cm, area = 1380 cm².\n(1/2) × (a + b) × 60 = 1380 ⇒ 30(a + b) = 1380 ⇒ a + b = 46.\nSolving a + b = 46 and a - b = 12:\na = (46 + 12)/2 = 29 cm, b = (46 - 12)/2 = 17 cm.",
    explanationHi:
      "समानांतर भुजाएँ a, b हैं: a - b = 12, h = 60, क्षेत्रफल = 1380 सेमी²।\n(1/2) × (a + b) × 60 = 1380 ⇒ a + b = 46।\nदोनों समीकरण हल करने पर: a = 29 सेमी, b = 17 सेमी।",
    commonMistakeEn:
      "Forgetting the 1/2 factor in the trapezium area formula, which gives a + b = 23 instead of 46.",
    commonMistakeHi:
      "समलंब के क्षेत्रफल सूत्र में (1/2) लगाना न भूलें।",
    ocrNoteDuringTest: {
      en: "Note: The area unit in the source OCR says cm³; it should be read as cm².",
      hi: "सूचना: मूल OCR में क्षेत्रफल की इकाई cm³ छपी है; इसे cm² पढ़ें।",
    },
    ocrDetail: {
      en: "Source OCR wrote '1380 cm^3' for area — standard typo for '1380 cm^2'.",
      hi: "मूल JSON में OCR त्रुटि के कारण क्षेत्रफल '1380 cm³' लिखा है, सही इकाई '1380 cm²' है।",
    },
  },
  Q35: {
    answer: "A",
    topic: "Mensuration",
    formula: "Diagonal of inscribed square = 2r; Side = r√2; Perimeter = 4r√2",
    explanationEn:
      "Diagonal of square = diameter of circle = 2 × 5 = 10 cm.\nSide s = diagonal / √2 = 10/√2 = 5√2 cm.\nPerimeter = 4 × s = 4 × 5√2 = 20√2 cm.",
    explanationHi:
      "वर्ग का विकर्ण = वृत्त का व्यास = 2 × 5 = 10 सेमी।\nवर्ग की भुजा = 10/√2 = 5√2 सेमी।\nपरिमाप = 4 × 5√2 = 20√2 सेमी।",
    commonMistakeEn:
      "Taking side = radius (5 cm) instead of diagonal = diameter (10 cm), or stopping after computing diagonal × √2 = 10√2 (option B trap!).",
    commonMistakeHi:
      "त्रिज्या (5) को विकर्ण मानने या 4 के बजाय 2 से गुणा करने से विकल्प B (10√2) की गलती हो जाती है।",
  },
  Q36: {
    answer: "B",
    topic: "Arithmetic",
    formula: "Average Speed = Total Distance / Total Time",
    explanationEn:
      "Total Distance = 45 + 80 + 6 = 131 km.\nTime taken for each leg:\nCycle: 45/15 = 3 h\nCar: 80/40 = 2 h\nFoot: 6/2 = 3 h\nTotal Time = 3 + 2 + 3 = 8 h.\nAverage speed = 131 / 8 = 16.375 ≈ 16.38 km/h.",
    explanationHi:
      "कुल दूरी = 45 + 80 + 6 = 131 किमी।\nकुल समय = (45/15) + (80/40) + (6/2) = 3 + 2 + 3 = 8 घंटे।\nऔसत चाल = 131 / 8 = 16.375 ≈ 16.38 किमी/घंटा।",
    commonMistakeEn:
      "Taking the simple mean of the three speeds (15 + 40 + 2)/3 = 19 km/h instead of Total Distance / Total Time.",
    commonMistakeHi:
      "तीनों चालों का साधारण औसत निकालना गलत है; हमेशा कुल दूरी / कुल समय लगाएँ।",
  },
  Q37: {
    answer: "B",
    topic: "Mensuration",
    formula: "Base area = (√3/4)a²; Face slant height l = √(e² - (a/2)²)",
    explanationEn:
      "Equilateral base side a = 8 cm ⇒ Base area = (√3/4) × 8² = 16√3 cm².\nEach triangular face has base 8 cm and slant edge e = 24 cm.\nFace slant height l = √(24² - 4²) = √(576 - 16) = √560 = 4√35 cm.\nLateral surface area = 3 × (1/2) × 8 × 4√35 = 48√35 cm².\nTotal Surface Area = 16√3 + 48√35 cm².",
    explanationHi:
      "समबाहु त्रिभुजाकार आधार (a = 8): क्षेत्रफल = (√3/4) × 64 = 16√3 सेमी²।\nप्रत्येक पार्श्व त्रिभुज की तिर्यक ऊँचाई l = √(24² - 4²) = √560 = 4√35 सेमी।\nपार्श्व क्षेत्रफल = 3 × (1/2) × 8 × 4√35 = 48√35 सेमी²।\nकुल पृष्ठीय क्षेत्रफल = 16√3 + 48√35 सेमी²।",
    commonMistakeEn:
      "Confusing slant edge (24 cm) with slant height of the triangular face, or forgetting the 3 triangular faces factor.",
    commonMistakeHi:
      "तिर्यक भुजा (24 सेमी) को सीधे त्रिभुज की ऊँचाई न मानें — पहले पाइथागोरस प्रमेय से l = √(24² - 4²) निकालें।",
  },
  Q38: {
    answer: "D",
    topic: "Probability",
    formula: "P(at least one solves) = 1 - P(none solves)",
    explanationEn:
      "Probabilities of NOT solving:\nP(A') = 1 - 3/7 = 4/7\nP(B') = 1 - 5/9 = 4/9\nP(C') = 1 - 1/5 = 4/5\nP(none solves) = (4/7) × (4/9) × (4/5) = 64/315.\nP(problem is solved) = 1 - 64/315 = 251/315.",
    explanationHi:
      "हल न कर पाने की प्रायिकताएँ: A' = 4/7, B' = 4/9, C' = 4/5।\nतीनों से हल न होने की प्रायिकता = (4/7)(4/9)(4/5) = 64/315।\nसमस्या हल होने की प्रायिकता = 1 - 64/315 = 251/315।",
    commonMistakeEn:
      "Stopping at 64/315 (option A trap!) — that is the probability that the problem is NOT solved, not that it IS solved.",
    commonMistakeHi:
      "64/315 (विकल्प A) समस्या हल न होने की प्रायिकता है। अंत में 1 में से घटाना (251/315) न भूलें।",
  },
  Q40: {
    answer: "C",
    topic: "Statistics",
    formula: "Empirical formula: Mode = 3 × Median - 2 × Mean",
    explanationEn:
      "Given Mean = 60, Median = 48.\nMode = 3(48) - 2(60) = 144 - 120 = 24.",
    explanationHi:
      "माध्य = 60, माध्यिका = 48।\nबहुलक = 3 × माध्यिका - 2 × माध्य = 3(48) - 2(60) = 144 - 120 = 24।",
    commonMistakeEn:
      "Swapping Mean and Median (computing 3×60 - 2×48 = 84) or swapping coefficients (2×48 - 3×60 < 0).",
    commonMistakeHi:
      "सूत्र में गुणांकों (3 × माध्यिका - 2 × माध्य) को आपस में न बदलें।",
  },
  Q41: {
    answer: "C",
    topic: "Algebra",
    explanationEn:
      "The original nested radical expression in the source PDF was OCR-noisy and omitted from the JSON text. Based on the PDF's handwritten working, the expression simplifies to 4/18 = 2/9 (Option C).",
    explanationHi:
      "मूल PDF के OCR में इस प्रश्न का व्यंजक स्पष्ट नहीं आ सका। PDF के हस्तलिखित हल के अनुसार इसका सरल मान 4/18 = 2/9 (विकल्प C) आता है।",
    commonMistakeEn:
      "This question's source expression could not be transcribed from OCR, so treat it as a reference item while reviewing your score.",
    commonMistakeHi:
      "मूल PDF में OCR त्रुटि के कारण यह व्यंजक उपलब्ध नहीं है; कृपया अपने स्कोर विश्लेषण में इसे संदर्भ के रूप में देखें।",
    ocrNoteDuringTest: {
      en: "Warning: The source PDF OCR failed to capture the mathematical expression for this question.",
      hi: "चेतावनी: मूल PDF के OCR में इस प्रश्न का गणितीय व्यंजक छूट गया है।",
    },
    ocrDetail: {
      en: "Source JSON explicitly marks this question as 'OCR noisy' and omits the radical expression. Answer key reflects the handwritten note: 4/18 = 2/9.",
      hi: "मूल JSON में इस प्रश्न को 'OCR noisy' चिह्नित किया गया है। उत्तर कुंजी हस्तलिखित नोट (4/18 = 2/9) के अनुसार है।",
    },
  },
  Q42: {
    answer: "A",
    topic: "Arithmetic",
    formula: "Effective factor = (Markup) × (Discount) × (True wt / False wt)",
    explanationEn:
      "Markup +50% ⇒ × 3/2.\nDiscount -20% ⇒ × 4/5.\nFaulty scale (gives 900g for 1000g) ⇒ × 1000/900 = 10/9.\nNet multiplier = (3/2) × (4/5) × (10/9) = 120/90 = 4/3.\nNet profit = (4/3 - 1) × 100% = 33.33% ≈ 33%.",
    explanationHi:
      "अंकित मूल्य वृद्धि +50% ⇒ 3/2, छूट -20% ⇒ 4/5।\nखराब तराजू (1000 ग्राम की जगह 900 ग्राम) ⇒ 10/9।\nशुद्ध अनुपात = (3/2) × (4/5) × (10/9) = 4/3।\nलाभ % = (1/3) × 100% = 33.33% ≈ 33%।",
    commonMistakeEn:
      "Treating faulty weight as a 10% gain (1.10) instead of 1000/900 = 11.11% gain (gives 1.2 × 1.1 = 1.32), or inverting 9/10 instead of 10/9.",
    commonMistakeHi:
      "गलत वजन का लाभ 10% नहीं बल्कि (100/900) = 11.11% होता है। सही गुणक 10/9 है।",
  },
  Q43: {
    answer: "A",
    topic: "Arithmetic",
    formula: "Time = Profit / Capital",
    explanationEn:
      "Time ratio = Profit / Capital = 2/3 : 3/4 : 5/8.\nLCM of (3, 4, 8) = 24. Multiply each fraction by 24:\n(2/3)×24 : (3/4)×24 : (5/8)×24 = 16 : 18 : 15.",
    explanationHi:
      "समय का अनुपात = लाभ / पूँजी = 2/3 : 3/4 : 5/8।\n3, 4, 8 के LCM = 24 से गुणा करने पर: 16 : 18 : 15।",
    commonMistakeEn:
      "Computing Capital / Profit instead of Profit / Capital, or multiplying numerator and denominator carelessly.",
    commonMistakeHi:
      "पूँजी / लाभ निकालने की गलती न करें — समय = लाभ / पूँजी होता है।",
  },
  Q44: {
    answer: "C",
    topic: "Arithmetic",
    formula: "Total value = Σ(coin value × number of coins)",
    explanationEn:
      "Let number of coins be 5x (25p), 4x (50p), 3x (₹2), 1x (₹5).\nTotal value in rupees:\n5x(0.25) + 4x(0.50) + 3x(2) + 1x(5) = 1.25x + 2x + 6x + 5x = 14.25x.\n14.25x = 285 ⇒ x = 285 / 14.25 = 20.\nDifference between 25p and ₹5 coins = 5x - 1x = 4x = 4 × 20 = 80.",
    explanationHi:
      "सिक्कों की संख्या = 5x, 4x, 3x, 1x।\nकुल मूल्य = 5x(0.25) + 4x(0.50) + 3x(2) + x(5) = 14.25x = 285।\nx = 285 / 14.25 = 20।\n25 पैसे और ₹5 के सिक्कों का अंतर = 5x - x = 4x = 80।",
    commonMistakeEn:
      "Mixing paise and rupees (e.g., adding 25 and 50 directly to 2 and 5 without converting paise to rupees).",
    commonMistakeHi:
      "पैसे (25, 50) को रुपये (0.25, 0.50) में बदले बिना सीधे ₹2 और ₹5 में न जोड़ें।",
  },
  Q45: {
    answer: "A",
    topic: "Number System",
    formula: "Write x = 15a, y = 15b with gcd(a, b) = 1",
    explanationEn:
      "Since HCF(x, y) = 15, let x = 15a and y = 15b.\nFirst expression: 36x² - 81y² = 9(4x² - 9y²) = 9 × 15² × (4a² - 9b²).\nSecond expression: 81x² - 9y² = 9(9x² - y²) = 9 × 15² × (9a² - b²).\nSo the HCF is ALWAYS divisible by 9 × 15² = 9 × 225 = 2025.\nCheck options:\n2025 ÷ 135 = 15 (exact!)\n2025 ÷ 120, 2025 ÷ 90, 2025 ÷ 180 are NOT integers.\nTherefore, it is guaranteed to be divisible by 135.",
    explanationHi:
      "HCF(x, y) = 15 ⇒ x = 15a, y = 15b।\nपहला व्यंजक = 9 × 15² (4a² - 9b²), दूसरा = 9 × 15² (9a² - b²)।\nअतः HCF हमेशा 9 × 15² = 2025 से विभाज्य होगा।\nविकल्पों में केवल 135 (2025/135 = 15) ही 2025 को पूरा विभाजित करता है।",
    commonMistakeEn:
      "Assuming the factor is 9 × 15 = 135 works directly — wait 90 and 180 also fail because 2025 is ODD (no factor of 2!). Eliminating even options (120, 90, 180) immediately reveals 135.",
    commonMistakeHi:
      "2025 एक विषम संख्या है, इसलिए कोई सम संख्या (120, 90, 180) इसे विभाजित नहीं कर सकती! इस ट्रिक से सीधे 135 मिल जाता है।",
  },
  Q46: {
    answer: "C",
    topic: "Arithmetic",
    formula: "Alligation rule on CP: (Cheaper - Mean) vs (Mean - Dearer)",
    explanationEn:
      "Selling price of mixture = ₹56/kg at 12% profit.\nCost price of mixture = 56 / 1.12 = ₹50/kg.\nBy alligation between ₹42 and ₹60 around mean ₹50:\nRatio (₹42 rice : ₹60 rice) = (60 - 50) : (50 - 42) = 10 : 8 = 5 : 4.\nSince 5 units = 24 kg, 4 units = (24/5) × 4 = 19.2 kg.",
    explanationHi:
      "मिश्रण का क्रय मूल्य (CP) = 56 / 1.12 = ₹50/किग्रा।\nएलिगेशन नियम से ₹42 व ₹60 के चावल का अनुपात = (60 - 50) : (50 - 42) = 10 : 8 = 5 : 4।\n5 इकाई = 24 किग्रा ⇒ 4 इकाई = (24/5) × 4 = 19.2 किग्रा।",
    commonMistakeEn:
      "Directly using the selling price ₹56 in alligation without converting it to cost price ₹50 first.",
    commonMistakeHi:
      "एलिगेशन में हमेशा एक जैसी राशि (तीनों क्रय मूल्य) रखनी चाहिए — SP ₹56 को पहले CP ₹50 में बदलें।",
  },
  Q47: {
    answer: "C",
    topic: "Algebra",
    explanationEn:
      "Check options directly in the first equation 2ˣ + 3ʸ = 17:\n(A) x=1, y=3: 2¹ + 3³ = 29 ≠ 17\n(B) x=3, y=3: 2³ + 3³ = 35 ≠ 17\n(C) x=3, y=2: 2³ + 3² = 8 + 9 = 17 ✓\n(D) x=1, y=2: 2¹ + 3² = 11 ≠ 17\nOnly Option C (x=3, y=2) satisfies the equation! (Note: the standard SSC CGL Mains second equation is 2ˣ⁺² - 3ʸ⁺¹ = 32 - 27 = 5.)",
    explanationHi:
      "पहले समीकरण 2ˣ + 3ʸ = 17 में विकल्प रखें:\n(A) 2 + 27 = 29 ≠ 17\n(B) 8 + 27 = 35 ≠ 17\n(C) 2³ + 3² = 8 + 9 = 17 ✓\n(D) 2 + 9 = 11 ≠ 17\nकेवल विकल्प C (x=3, y=2) सही है! (मूल SSC प्रश्न का दूसरा समीकरण 2ˣ⁺² - 3ʸ⁺¹ = 5 होता है: 32 - 27 = 5।)",
    commonMistakeEn:
      "Solving algebraically instead of plugging options when exponents are small integers; plugging options solves it in 5 seconds.",
    commonMistakeHi:
      "ऐसे घातांकी समीकरणों में विकल्प सीधे रखकर जाँचना सबसे तेज और सटीक तरीका है।",
    ocrNoteDuringTest: {
      en: "Note: The source OCR may have a minor typo in the exponent of the second equation.",
      hi: "सूचना: मूल OCR में दूसरे समीकरण के घातांक में मामूली त्रुटि हो सकती है।",
    },
    ocrDetail: {
      en: "OCR wrote 2^(x+3) - 3^(y+1) = 5; the original SSC CGL Mains 2022 equation is 2^(x+2) - 3^(y+1) = 5, confirming x = 3, y = 2.",
      hi: "OCR में 2^(x+3) लिखा गया है; वास्तविक SSC प्रश्न में 2^(x+2) - 3^(y+1) = 5 था, जिससे x=3, y=2 सत्यापित होता है।",
    },
  },
  Q48: {
    answer: "C",
    topic: "Algebra",
    formula: "x-intercept: put y = 0; y-intercept: put x = 0",
    explanationEn:
      "Equation: 57x - 19y = 399. Divide throughout by 19: 3x - y = 21.\nWhere it cuts x-axis (y = 0): 3x = 21 ⇒ x = 7 ⇒ (7, 0).\nWhere it cuts y-axis (x = 0): -y = 21 ⇒ y = -21 ⇒ (0, -21).",
    explanationHi:
      "57x - 19y = 399 को 19 से भाग देने पर: 3x - y = 21।\nx-अक्ष (y = 0): 3x = 21 ⇒ (7, 0)।\ny-अक्ष (x = 0): -y = 21 ⇒ (0, -21)।",
    commonMistakeEn:
      "Forgetting the minus sign in front of 19y when finding the y-intercept (choosing (0, 21) instead of (0, -21)).",
    commonMistakeHi:
      "y-अंतःखंड निकालते समय '-19y' का ऋण चिह्न न भूलें, इसलिए y = -21 होगा (21 नहीं)।",
  },
  Q49: {
    answer: "C",
    topic: "Arithmetic",
    formula: "P = I/(1 + r) + I/(1 + r)²",
    explanationEn:
      "Rate r = 40% = 2/5 ⇒ 1 + r = 7/5.\nUsing ratio method for 2 equal instalments:\nYear 1: 5 → 7 (multiply by 7 → 35 : 49)\nYear 2: 5² → 7² (25 : 49)\nTotal principal = 35 + 25 = 60 units = ₹1,500 ⇒ 1 unit = ₹25.\nEach instalment = 49 units = 49 × 25 = ₹1,225.",
    explanationHi:
      "दर 40% = 2/5 (मिश्रधन अनुपात 5:7)।\nवर्ष 1 (समान किस्त के लिए 7 से गुणा): 35 : 49\nवर्ष 2: 25 : 49\nकुल मूलधन = 35 + 25 = 60 इकाई = ₹1,500 ⇒ 1 इकाई = ₹25।\nप्रत्येक किस्त = 49 × 25 = ₹1,225।",
    commonMistakeEn:
      "Computing CI amount for 2 years and simply dividing by 2 (gives 1500 × 49/25 ÷ 2 = ₹1,470 — option B trap!). That ignores that the first instalment stops earning interest after year 1.",
    commonMistakeHi:
      "2 साल का कुल चक्रवृद्धि मिश्रधन निकालकर उसे सीधे 2 से भाग देना गलत है (₹1,470 विकल्प B जाल है)।",
  },
  Q50: {
    answer: "A",
    topic: "Statistics",
    formula: "Mode = observation with the highest frequency",
    explanationEn:
      "Count frequencies in: 5, 7, 9, 7, 3, 7, 5, 7, 8, 6, 7.\n• 7 appears 5 times\n• 5 appears 2 times\n• 3, 6, 8, 9 appear 1 time each.\nTherefore, mode = 7.",
    explanationHi:
      "आँकड़ों में बारंबारता: 7 (5 बार), 5 (2 बार), बाकी 1-1 बार।\nसबसे अधिक बार आने वाली संख्या बहुलक है = 7।",
    commonMistakeEn:
      "Confusing Mode (most frequent = 7) with Median (middle sorted value) or Range (9 - 3 = 6).",
    commonMistakeHi:
      "बहुलक (सर्वाधिक बार आने वाला मान) को परिसर (9-3=6) या माध्य से भ्रमित न करें।",
  },
  Q51: {
    answer: "B",
    topic: "Mensuration",
    formula: "V(prism) = Base Area × h; V(pyramid) = (1/3) × Base Area × h",
    explanationEn:
      "With identical base area B and height h:\nV(prism) : V(pyramid) = (B × h) : ((1/3) × B × h) = 1 : 1/3 = 3 : 1.",
    explanationHi:
      "समान आधार क्षेत्रफल और ऊँचाई के लिए:\nप्रिज्म का आयतन : पिरामिड का आयतन = (Bh) : (⅓Bh) = 3 : 1।",
    commonMistakeEn:
      "Reversing the order to 1:3 (option C trap!). Always check which solid is mentioned first in the question.",
    commonMistakeHi:
      "क्रम उलटा करके 1:3 (विकल्प C) न चुनें — प्रश्न में प्रिज्म पहले और पिरामिड बाद में पूछा गया है।",
  },
  Q52: {
    answer: "C",
    topic: "Statistics",
    formula: "Median depends only on the position of the middle observation(s)",
    explanationEn:
      "There are 11 distinct sorted observations, so the median is the 6th value (73.2).\nThe largest 5 observations are the 7th, 8th, 9th, 10th, and 11th values.\nIncreasing them by 3 keeps them greater than the 6th value, so the 6th value itself doesn't move or change.\nTherefore, the median remains the same (73.2).",
    explanationHi:
      "11 प्रेक्षणों की माध्यिका ठीक बीच का (6वाँ) पद = 73.2 है।\nसबसे बड़े 5 पद (7वें से 11वें) में 3 जोड़ने पर न तो क्रम बदलता है और न ही 6वाँ पद।\nअतः माध्यिका पहले के समान ही रहती है।",
    commonMistakeEn:
      "Thinking median behaves like mean (increases when values increase). Only the mean increases; the median stays unchanged!",
    commonMistakeHi:
      "माध्यिका (Median) माध्य (Mean) की तरह सभी मानों पर निर्भर नहीं करती; केवल बीच का पद मायने रखता है।",
  },
  Q53: {
    answer: "A",
    topic: "Trigonometry",
    formula: "tan 45° = 1; tan 60° = √3",
    explanationEn:
      "Let horizontal distance = d and tower height = H. Building height = 680 m.\nFrom top of building (45°): tan 45° = (H - 680)/d ⇒ d = H - 680.\nFrom foot of building (60°): tan 60° = H/d ⇒ H = d√3 = (H - 680)√3.\nH(√3 - 1) = 680√3 ⇒ H = 680√3(√3 + 1) / 2 = 340(3 + √3) m.",
    explanationHi:
      "मान लें दूरी = d, टावर की ऊँचाई = H।\nशीर्ष से (45°): d = H - 680।\nआधार से (60°): H = d√3 ⇒ H = (H - 680)√3।\nH(√3 - 1) = 680√3 ⇒ परिमेयकरण करने पर H = 340(3 + √3) मी।",
    commonMistakeEn:
      "Sign error during rationalization of 1/(√3 - 1) = (√3 + 1)/2 (picking option D with minus sign instead of option A with plus sign).",
    commonMistakeHi:
      "परिमेयकरण में (√3 - 1) का संयुग्मी (√3 + 1) होता है; ऋण चिह्न वाला विकल्प D गलत है।",
  },
  Q54: {
    answer: "C",
    topic: "Trigonometry",
    formula: "cosec²θ = 1 + cot²θ; sec²θ = 1 + tan²θ",
    explanationEn:
      "Expand both squares:\n= (sin²θ + cosec²θ + 2) + (cos²θ + sec²θ + 2)\n= (sin²θ + cos²θ) + 4 + (1 + cot²θ) + (1 + tan²θ)\n= 1 + 4 + 1 + 1 + tan²θ + cot²θ\n= 7 + tan²θ + cot²θ.",
    explanationHi:
      "दोनों वर्गों का विस्तार:\n= (sin²θ + cos²θ) + 2 + 2 + cosec²θ + sec²θ\n= 1 + 4 + (1 + cot²θ) + (1 + tan²θ)\n= 7 + tan²θ + cot²θ।",
    commonMistakeEn:
      "Forgetting the extra '+1' terms when converting cosec²θ → 1 + cot²θ and sec²θ → 1 + tan²θ (giving 5 instead of 7 — option A trap!).",
    commonMistakeHi:
      "cosec²θ = 1 + cot²θ और sec²θ = 1 + tan²θ के दोनों '+1' जोड़ना भूल जाने से 5 (विकल्प A) आ जाता है, सही मान 7 है।",
  },
  Q55: {
    answer: "D",
    topic: "Geometry",
    formula: "Cyclic quadrilateral: opposite angles sum to 180°",
    explanationEn:
      "In cyclic quadrilateral PQRS:\n∠P + ∠R = 180°. Given ∠P = 3∠R ⇒ 4∠R = 180° ⇒ ∠R = 45°.\n∠Q + ∠S = 180°. Given ∠S = 4∠Q ⇒ 5∠Q = 180° ⇒ ∠Q = 36° ⇒ ∠S = 144°.\nTherefore, ∠S + ∠R = 144° + 45° = 189°.",
    explanationHi:
      "चक्रीय चतुर्भुज में सम्मुख कोणों का योग 180° होता है:\n∠P + ∠R = 4∠R = 180° ⇒ ∠R = 45°।\n∠Q + ∠S = 5∠Q = 180° ⇒ ∠Q = 36°, ∠S = 144°।\nअतः ∠S + ∠R = 144° + 45° = 189°।",
    commonMistakeEn:
      "Adding ∠Q + ∠R instead of ∠S + ∠R, or assuming the sum of two angles of a quadrilateral cannot exceed 180°.",
    commonMistakeHi:
      "∠Q (36°) और ∠S (144°) में भ्रम न करें। यहाँ ∠S + ∠R = 144° + 45° = 189° पूछा गया है।",
  },
  Q56: {
    answer: "A",
    topic: "Number System",
    formula: "Divisibility by 11: |(sum of odd places) - (sum of even places)| = 0 or 11k",
    explanationEn:
      "Test 5214341:\nOdd positions: 5 + 1 + 3 + 1 = 10\nEven positions: 2 + 4 + 4 = 10\nDifference = 10 - 10 = 0 ⇒ Divisible by 11!\n(Check others: B diff = 3, C diff = 1, D diff = 4.)",
    explanationHi:
      "5214341 की जाँच:\nविषम स्थान: 5 + 1 + 3 + 1 = 10\nसम स्थान: 2 + 4 + 4 = 10\nअंतर = 10 - 10 = 0 ⇒ यह 11 से पूर्णतः विभाज्य है।",
    commonMistakeEn:
      "Skipping a digit while alternating positions in 7-digit numbers. Grouping in pairs from right can help double-check.",
    commonMistakeHi:
      "7 अंकों की संख्या में एकांतर अंकों को जोड़ते समय कोई अंक छूट न जाए — दोनों समूहों में 4 और 3 अंक होने चाहिए।",
  },
  Q57: {
    answer: "A",
    topic: "Number System",
    formula: "Break number into known multiples of 7",
    explanationEn:
      "463y = 4620 + 10 + y.\nSince 4620 = 7 × 660 is divisible by 7, (10 + y) must be divisible by 7.\nFor digit y (0–9), 10 + y = 14 ⇒ y = 4.\nCheck: 4634 ÷ 7 = 662.",
    explanationHi:
      "463y = 4620 + 10 + y।\n4620, 7 से विभाज्य है (7×660)। अतः 10 + y भी 7 से विभाज्य होना चाहिए।\nएकल अंक y के लिए 10 + y = 14 ⇒ y = 4। (जाँच: 4634 ÷ 7 = 662।)",
    commonMistakeEn:
      "Arithmetic error when dividing 4630 by 7 (remainder is 3, so we need y = 7 - 3 = 4).",
    commonMistakeHi:
      "4630 को 7 से भाग देने पर शेषफल 3 बचता है; इसलिए पूर्ण विभाजन के लिए y = 7 - 3 = 4 चाहिए।",
  },
  Q58: {
    answer: "B",
    topic: "Number System",
    formula: "Rule of 7 (3-digit blocks): alternating sum/difference of right-to-left triplets",
    explanationEn:
      "Group 3798125P369 into triplets from the right:\n369, 25P, 981, 37.\nAlternating sum = (369 + 981) - (25P + 37) = 1350 - (287 + P) = 1063 - P.\nNow find 1063 mod 7: 7 × 151 = 1057 ⇒ remainder = 6.\nSo 6 - P ≡ 0 (mod 7) ⇒ P = 6.\nCheck: Option 2 (normalized to B) is 6.",
    explanationHi:
      "3798125P369 को दाएँ से 3-3 अंकों के समूहों में बाँटें: 369, 25P, 981, 37।\nएकांतर योग = (369 + 981) - (25P + 37) = 1350 - (287 + P) = 1063 - P।\n1063 को 7 से भाग देने पर शेषफल 6 बचता है।\nअतः 6 - P = 0 ⇒ P = 6। (विकल्प 2 / B = 6।)",
    commonMistakeEn:
      "Grouping digits from the LEFT instead of the RIGHT breaks the 1001 ≡ 0 (mod 7) rule. Also note in the source JSON this question's options were numbered 1–4 instead of A–D.",
    commonMistakeHi:
      "3-3 अंकों के समूह हमेशा दाईं ओर से बनाए जाते हैं, बाईं ओर से नहीं। साथ ही ध्यान दें कि मूल JSON में इसके विकल्प 1–4 के रूप में दिए गए थे (यहाँ A–D में मानकीकृत हैं)।",
  },
  Q59: {
    answer: "D",
    topic: "Probability",
    formula: "Binomial distribution: P(X = k) = ⁿCₖ · pᵏ · qⁿ⁻ᵏ",
    explanationEn:
      "n = 10 shots, k = 2 hits.\np (hit) = 5/8, q (miss) = 1 - 5/8 = 3/8.\nP(X = 2) = ¹⁰C₂ × (5/8)² × (3/8)⁸\n= (10 × 9 / 2) × (25 / 8²) × (3⁸ / 8⁸)\n= (45 × 25 × 3⁸) / 8¹⁰ = (1125 × 3⁸) / 8¹⁰.",
    explanationHi:
      "n = 10, k = 2, p = 5/8, q = 3/8।\nP(X = 2) = ¹⁰C₂ × (5/8)² × (3/8)⁸\n= 45 × 25 × 3⁸ / 8¹⁰ = (1125 × 3⁸) / 8¹⁰।",
    commonMistakeEn:
      "Forgetting the binomial coefficient ¹⁰C₂ = 45, or miscalculating 45 × 25 (45 × 25 = 1125, not 1135 or 1165).",
    commonMistakeHi:
      "¹⁰C₂ = 45 से गुणा करना न भूलें और 45 × 25 = 1125 की सही गणना करें।",
  },
};
