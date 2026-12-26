import "server-only";
import type { SolutionEntry } from "./solutionsPart1";

export const SOLUTIONS_PRACTISE_04: Record<string, SolutionEntry> = {
  Q1: {
    answer: "B",
    topic: "Algebra",
    formula: "Eliminate variables from the three linear equations",
    explanationEn:
      "Subtract equation 2 from equation 1: −Y + Z = 7 ⇒ Z = Y + 7.\nFrom equation 2: X + 7 = 9 ⇒ X = 2.\nEquation 3: 4 − 3Y − (Y + 7) = 9 ⇒ −4Y = 12 ⇒ Y = −3.",
    explanationHi:
      "समीकरण हल करने पर X = 2, Z = 4, Y = −3।",
    commonMistakeEn: "Sign errors while subtracting equations commonly produce Y = 3 or Y = −4.",
    commonMistakeHi: "समीकरण घटाते समय चिह्न की गलती से Y = 3 आ सकता है।",
  },
  Q2: {
    answer: "D",
    topic: "Trigonometry",
    formula: "sin(A+C) and cos(A+C)",
    explanationEn:
      "Right angle at B and tan A = √3 ⇒ A = 60°, C = 30°.\nsin A cos C + cos A sin C = sin(A+C) = sin 90° = 1.\ncos A cos C − sin A sin C = cos(A+C) = 0.",
    explanationHi: "A = 60°, C = 30°। मान 1 और 0 हैं।",
    commonMistakeEn: "Evaluating the two expressions separately with 60° and 30° values and then pairing the wrong option.",
    commonMistakeHi: "sin(A+C) और cos(A+C) की पहचान न करने से विकल्प गलत हो सकता है।",
  },
  Q3: {
    answer: "C",
    topic: "Arithmetic",
    formula: "SI = P × R × T / 100, T in years",
    explanationEn:
      "From 14 Feb to 28 Apr 2023: 14 + 31 + 28 = 73 days (start date excluded).\nSI = 2000 × 6.5/100 × 73/365 = 26.",
    explanationHi: "दिन = 73। साधारण ब्याज = ₹26।",
    commonMistakeEn: "Counting both the start and end dates, which gives 74 days and a non-option interest.",
    commonMistakeHi: "आरंभ और अंत दोनों दिन गिनने पर दिनों की संख्या गलत हो जाती है।",
  },
  Q4: {
    answer: "D",
    topic: "Probability",
    formula: "Exactly one hit = P(A)P(B′) + P(A′)P(B)",
    explanationEn: "(2/3)(1/4) + (1/3)(3/4) = 2/12 + 3/12 = 5/12.",
    explanationHi: "(2/3)(1/4) + (1/3)(3/4) = 5/12।",
    commonMistakeEn: "Adding 2/3 and 3/4, or computing the probability that both hit.",
    commonMistakeHi: "दोनों के लगने या दोनों के चूकने की प्रायिकता निकालना गलत है।",
  },
  Q5: {
    answer: "C",
    topic: "Trigonometry",
    formula: "tan θ tan(90° − θ) = 1",
    explanationEn:
      "tan(x+y) tan(x−y) = 1 ⇒ (x+y) + (x−y) = 90° ⇒ 2x = 90° ⇒ x = 45° ⇒ tan x = 1.",
    explanationHi: "2x = 90° ⇒ tan x = 1।",
    commonMistakeEn: "Assuming y is given and trying to solve for a specific y. y cancels out.",
    commonMistakeHi: "y का मान निकालने की कोशिश अनावश्यक है; y कट जाता है।",
  },
  Q6: {
    answer: "C",
    topic: "Statistics",
    formula: "Median = l + [(N/2 − cf) / f] × h",
    explanationEn:
      "N = 68, N/2 = 34. cf before 40–60 is 25, f = 24, h = 20.\nMedian = 40 + (9/24)×20 = 47.5.",
    explanationHi: "माध्यिका = 40 + (9/24)×20 = 47.5।",
    commonMistakeEn: "Using N/2 = 34 with the cumulative frequency that already includes the median class.",
    commonMistakeHi: "माध्यिका वर्ग से पहले की संचयी बारंबारता लेनी होती है।",
  },
  Q7: {
    answer: "A",
    topic: "Statistics",
    formula: "Median = l + [(N/2 − cf) / f] × h",
    explanationEn:
      "N = 32, N/2 = 16. cf before 20–25 is 14, f = 7, h = 5.\nMedian = 20 + (2/7)×5 = 20 + 10/7 ≈ 21.43.",
    explanationHi: "माध्यिका = 20 + 10/7 ≈ 21.43।",
    commonMistakeEn: "The question is split across two pages in the notes; use N = 32 and the 20–25 class.",
    commonMistakeHi: "प्रश्न दो पृष्ठों में बँटा है; N = 32 और वर्ग 20–25 लें।",
  },
  Q8: {
    answer: "D",
    topic: "Statistics",
    formula: "Even count: median = average of the two middle terms",
    explanationEn:
      "Sorted ages: 11, 12, 13, 13, 14, 15, 16, 17, 18, 19.\nMedian = (14 + 15) / 2 = 14.5.",
    explanationHi: "क्रमबद्ध करने पर माध्यिका = (14+15)/2 = 14.5।",
    commonMistakeEn: "Taking the median of the unsorted list, or picking only 14 or only 15.",
    commonMistakeHi: "बिना क्रमबद्ध किए माध्यिका निकालना गलत है।",
  },
  Q9: {
    answer: "C",
    topic: "Statistics",
    formula: "Mode = 3 Median − 2 Mean",
    explanationEn:
      "Mean = 264/12 = 22. Sorted median = (22 + 24)/2 = 23.\nEmpirical mode = 3×23 − 2×22 = 25.",
    explanationHi: "माध्य 22, माध्यिका 23, बहुलक = 25।",
    commonMistakeEn:
      "Reporting the actual mode 24. The question specifically asks for the empirical-formula mode.",
    commonMistakeHi: "वास्तविक बहुलक 24 है, पर प्रश्न मूलानुपाती सूत्र वाला बहुलक पूछता है, जो 25 है।",
  },
  Q10: {
    answer: "D",
    topic: "Geometry",
    formula: "Right triangle: R = hypotenuse / 2",
    explanationEn: "20² + 21² = 29², so the triangle is right-angled. Circumradius = 29/2 = 14.5 cm.",
    explanationHi: "त्रिभुज समकोण है। परित्रिज्या = 29/2 = 14.5 cm।",
    commonMistakeEn: "Using R = abc / 4Δ with a wrong area, or taking 29 as a leg rather than the hypotenuse.",
    commonMistakeHi: "29 को कर्ण न मानकर कोई और भुजा कर्ण मान लेना गलत है।",
  },
  Q11: {
    answer: "A",
    topic: "Arithmetic",
    formula: "Average of first n even numbers = n + 1",
    explanationEn: "Average of the first 91 even numbers = 91 + 1 = 92.",
    explanationHi: "प्रथम 91 सम संख्याओं का औसत = 92।",
    commonMistakeEn: "Using the first-n-odd shortcut, which would give 91.",
    commonMistakeHi: "विषम संख्याओं वाला सूत्र n लगाने पर 91 आ जाता है, जो गलत है।",
  },
  Q12: {
    answer: "B",
    topic: "Trigonometry",
    formula: "If (sec − tan)/(sec + tan) = 1/9 then sec − tan = 1/3",
    explanationEn:
      "sec θ − tan θ = 1/3 and sec θ + tan θ = 3 ⇒ sec θ = 5/3, tan θ = 4/3, sin θ = 4/5.\n(4/5 − 16/9) / (4/5 + 16/9) = −44/116 = −11/29.",
    explanationHi: "sin θ = 4/5, tan θ = 4/3। अभीष्ट मान = −11/29।",
    commonMistakeEn: "Dropping the negative sign, or taking sec − tan = 1/9 instead of 1/3.",
    commonMistakeHi: "ऋण चिह्न छोड़ देना या sec − tan = 1/9 मान लेना गलत है।",
  },
  Q13: {
    answer: "B",
    topic: "Geometry",
    formula: "Side ratio = square root of the area ratio",
    explanationEn: "√121 : √225 = 11 : 15.",
    explanationHi: "भुजाओं का अनुपात = 11 : 15।",
    commonMistakeEn: "Using the area ratio 121:225 itself as the side ratio.",
    commonMistakeHi: "क्षेत्रफल अनुपात को ही भुजा अनुपात मान लेना गलत है।",
  },
  Q14: {
    answer: "B",
    topic: "Algebra",
    formula: "Translate the age statements into one linear equation",
    explanationEn:
      "Anil = x, Dinesh = 3x, Beena = x + 5, Charu = (x + 5)/2.\n3x − (x + 5)/2 = 45 ⇒ x = 19.\nDinesh + Charu = 57 + 12 = 69.",
    explanationHi: "अनिल = 19, दिनेश = 57, चारू = 12। योग = 69।",
    commonMistakeEn: "Taking Anil as older than Beena, which contradicts the given condition.",
    commonMistakeHi: "बीना, अनिल से बड़ी है — यह शर्त न भूलें।",
  },
  Q15: {
    answer: "D",
    topic: "Arithmetic",
    formula: "Opposite directions: time = track / (sum of speeds)",
    explanationEn:
      "Relative speed = 36 km/h = 10 m/s. Time = 2200 / 10 = 220 s = 3 min 40 sec.",
    explanationHi: "सापेक्ष चाल = 10 m/s। समय = 220 सेकंड = 3 मिनट 40 सेकंड।",
    commonMistakeEn: "Using the difference of speeds, which is for the same direction.",
    commonMistakeHi: "विपरीत दिशा में चालें जुड़ती हैं, घटती नहीं।",
  },
  Q16: {
    answer: "A",
    topic: "Algebra",
    formula: "x² + y² = (x + y)² − 2xy",
    explanationEn: "x + y = 16, xy = 59. x² + y² = 256 − 118 = 138.",
    explanationHi: "x² + y² = 256 − 118 = 138।",
    commonMistakeEn: "Squaring 8 + √5 directly and mishandling the 16√5 cross term.",
    commonMistakeHi: "सीधे वर्ग करने में 16√5 पद संभालना भूलना सामान्य गलती है।",
  },
  Q17: {
    answer: "A",
    topic: "Arithmetic",
    formula: "Alligation on milk fractions 4/9 and 2/3 to get 8/13",
    explanationEn:
      "Milk fractions: A = 4/9, B = 2/3, final = 8/13.\nx : y = (2/3 − 8/13) : (8/13 − 4/9) = 3 : 10.",
    explanationHi: "मिश्रण नियम से x : y = 3 : 10।",
    commonMistakeEn: "Alligating water fractions without converting, or swapping x and y.",
    commonMistakeHi: "x और y का अनुपात उल्टा लिख देना सामान्य गलती है।",
  },
  Q18: {
    answer: "D",
    topic: "Mensuration",
    formula: "Curved surface = πrl; volume = (1/3)πr²h",
    explanationEn:
      "πrl = 5πr² ⇒ l = 5r. Then 24r² = 63², r² = 3969/24.\nVolume = (1/3)×(22/7)×(3969/24)×63 = 10914.75 cm³.",
    explanationHi: "l = 5r। आयतन = 10914.75 cm³।",
    commonMistakeEn: "Using total surface instead of curved surface, or taking l = 5h.",
    commonMistakeHi: "वक्र पृष्ठ को 5πr² के बराबर रखने पर l = 5r मिलता है, l = 5h नहीं।",
  },
  Q19: {
    answer: "A",
    topic: "Number System",
    formula: "19³ = 6859 and 6⁴ = 1296",
    explanationEn:
      "∛6859 = 19 and ∜1296 = 6.\n(19/6) × (3/57) × 42 = (19/6) × (1/19) × 42 = 7.\nThe notes OCR showed only a fragment of this expression; the official question is restored above.",
    explanationHi: "∛6859 = 19, ∜1296 = 6। मान = 7।",
    commonMistakeEn: "Taking √1296 = 36 instead of the fourth root 6.",
    commonMistakeHi: "1296 का वर्गमूल 36 नहीं, चतुर्थ मूल 6 लेना है।",
    ocrDetail: {
      en: "The source OCR truncated this item to cuberoot(6859) * sqrt(1296). The official SSC CGL 2024 question is (∛6859 / ∜1296) × (3/57) × 42.",
      hi: "स्रोत OCR में प्रश्न अधूरा था। आधिकारिक प्रश्न (∛6859 / ∜1296) × (3/57) × 42 है।",
    },
  },
  Q20: {
    answer: "A",
    topic: "Geometry",
    formula: "Angles on a straight line add to 180°",
    explanationEn:
      "HJ = HK and HG = GK = JK give ∠HGK = 108° and ∠GKJ = 36°.\nSum = 144°. Two-thirds of 144° = 96°.",
    explanationHi: "∠HGK + ∠GKJ = 144°। इसका दो-तिहाई = 96°।",
    commonMistakeEn: "Stopping at 144° or taking two-thirds of only one of the two angles.",
    commonMistakeHi: "144° पर रुक जाना गलत है; दो-तिहाई 96° है।",
  },
  Q21: {
    answer: "B",
    topic: "Geometry",
    formula: "Tangent-secant: CD² = CB × CA",
    explanationEn:
      "∠DBC = 120° and AB is the diameter, so ∠DBA = 60°. Triangle OBD is equilateral and BD = r.\nCD² = 147 = CB × CA. With the 30° angles, r = 7 and diameter = 14 cm.",
    explanationHi: "स्पर्शरेखा-छेदक प्रमेय से व्यास = 14 cm।",
    commonMistakeEn: "Using CD as the radius, or answering the radius 7 instead of the diameter 14.",
    commonMistakeHi: "त्रिज्या 7 cm चुन लेना गलत है; व्यास 14 cm पूछा गया है।",
  },
  Q22: {
    answer: "D",
    topic: "Arithmetic",
    formula: "Free-item discount = free / total received",
    explanationEn: "Pay for 5 and receive 6, so discount = 1/6 ≈ 16.67%.",
    explanationHi: "5 का भुगतान, 6 बोतलें ⇒ छूट = 16.67%।",
    commonMistakeEn: "Writing 1/5 = 20%. The free bottle is one of the six received, not one of the five paid.",
    commonMistakeHi: "1/5 = 20% गलत है; सही हर 6 है।",
  },
  Q23: {
    answer: "A",
    topic: "Geometry",
    formula: "Exterior angle of a cyclic quadrilateral equals the interior opposite angle",
    explanationEn:
      "Arc ABC subtends 134° at the centre, so the angle on the remaining circumference is 67°.\nB lies on arc ABC, so ∠ABC = 113°. Produced AB makes ∠CBP = 67°.",
    explanationHi: "चक्रीय चतुर्भुज के बाह्य कोण गुण से ∠CBP = 67°।",
    commonMistakeEn:
      "Taking the inscribed angle at B as 67°. Because B lies on arc ABC, ∠ABC is 113° and the exterior angle is 67°.",
    commonMistakeHi: "B चाप ABC पर है, इसलिए ∠ABC = 113° और ∠CBP = 67°।",
  },
  Q24: {
    answer: "B",
    topic: "Arithmetic",
    formula: "Convert km/h to m/s with × 5/18",
    explanationEn:
      "P runs 400 m at 12 km/h in 120 s. Q runs 380 m in 133 s.\nQ’s speed = (380/133) × 18/5 = 10.29 km/h.",
    explanationHi: "Q की चाल = 10.29 km/h।",
    commonMistakeEn: "Giving Q 400 m instead of 380 m, or forgetting the 13-second margin.",
    commonMistakeHi: "Q को 20 m की बढ़त मिली है, इसलिए Q केवल 380 m दौड़ता है।",
  },
  Q25: {
    answer: "D",
    topic: "Arithmetic",
    formula: "A = P (1 − r/100)^t",
    explanationEn: "Present population = 9,487,500 × (0.92)² = 8,030,220.",
    explanationHi: "वर्तमान जनसंख्या = 9487500 × (92/100)² = 8030220।",
    commonMistakeEn: "Applying 8% only once, or decreasing by 16% simple.",
    commonMistakeHi: "दो वर्षों के लिए चक्रवृद्धि क्षय लगाना है, साधारण 16% नहीं।",
  },
  Q26: {
    answer: "B",
    topic: "Algebra",
    formula: "Set up (4x + 4) / (3x + 4) = 6/5",
    explanationEn:
      "Present ages 4x and 3x. After 4 years: (4x+4)/(3x+4) = 6/5 ⇒ x = 2.\nAges 8 and 6. After 22 years the sum is 14 + 44 = 58.",
    explanationHi: "आयु 8 और 6। 22 वर्ष बाद योग = 58।",
    commonMistakeEn: "The item is split across two pages; the asked quantity is the sum 22 years from now, not the present sum 14.",
    commonMistakeHi: "वर्तमान योग 14 नहीं, 22 वर्ष बाद का योग 58 पूछा गया है।",
  },
  Q27: {
    answer: "D",
    topic: "Arithmetic",
    formula: "Gain = 2 × earlier loss",
    explanationEn:
      "CP − 680 = loss, and 1070 − CP = 2(CP − 680).\n2430 = 3 CP ⇒ CP = ₹810.",
    explanationHi: "3 गुना क्रय मूल्य वाला समीकरण: CP = ₹810।",
    commonMistakeEn: "Taking the later gain equal to the earlier loss, which gives CP = 875, not an option.",
    commonMistakeHi: "लाभ को हानि के बराबर मानना गलत है; लाभ, हानि का दोगुना है।",
  },
  Q28: {
    answer: "C",
    topic: "Mensuration",
    formula: "Enclosed area = equilateral triangle − 3 sectors of 60°",
    explanationEn:
      "Radius = 10.5 cm, centre-to-centre distance = 21 cm.\nArea = (√3/4)×21² − (1/2)×(22/7)×(10.5)² ≈ 17.70 cm².",
    explanationHi: "घिरा क्षेत्रफल ≈ 17.70 cm²।",
    commonMistakeEn: "Using diameter 21 as the radius, or subtracting only one sector.",
    commonMistakeHi: "त्रिज्या 10.5 cm है, 21 cm नहीं। तीनों वृत्तखंड घटाने होते हैं।",
  },
  Q29: {
    answer: "C",
    topic: "Probability",
    formula: "Independent if P(A ∩ B) = P(A)P(B)",
    explanationEn:
      "P(A) = 3/4 + 1/4 − 1/2 = 1/2.\nP(A)P(B) = 1/4 = P(A ∩ B), so A and B are independent.",
    explanationHi: "P(A) = 1/2 और P(A)P(B) = P(A ∩ B) ⇒ घटनाएँ स्वतंत्र हैं।",
    commonMistakeEn:
      "Choosing “Not Mutually Exclusive”. That statement is also true, but the official classification asked here is Independent.",
    commonMistakeHi: "“परस्पर अपवर्जी नहीं” भी सत्य है, पर आधिकारिक उत्तर Independent है।",
  },
  Q30: {
    answer: "C",
    topic: "Arithmetic",
    formula: "SI = P × R × T / 100",
    explanationEn:
      "13 Feb to 27 Apr 2023 is again 73 days. SI = 2000 × 6.5/100 × 73/365 = 26.",
    explanationHi: "73 दिनों का साधारण ब्याज = ₹26।",
    commonMistakeEn: "Using a 365-day year inconsistently with the day count, or mixing this item with Q3’s dates.",
    commonMistakeHi: "दिनों की गिनती 73 रखें; उत्तर ₹26 है।",
  },
  Q31: {
    answer: "C",
    topic: "Geometry",
    formula: "Area of quadrilateral = (1/2) × diagonal × (h1 + h2)",
    explanationEn: "Area = (1/2) × 70 × (18 + 20) = 1330 cm².",
    explanationHi: "क्षेत्रफल = (1/2) × 70 × 38 = 1330।",
    commonMistakeEn: "Using only one perpendicular, or multiplying 70 × 38 without the 1/2.",
    commonMistakeHi: "1/2 लगाना न भूलें।",
  },
  Q32: {
    answer: "A",
    topic: "Trigonometry",
    formula: "cos 63° = sin 27°",
    explanationEn:
      "sin 27° = √(p² − q²) / p, so cosec 27° = p / √(p² − q²).\ncosec 27° − cos 63° = q² / [p √(p² − q²)].",
    explanationHi: "अभीष्ट मान = q² / [p √(p² − q²)]।",
    commonMistakeEn: "Treating cos 63° as cos 27°, which would not produce a difference of this form.",
    commonMistakeHi: "cos 63° = sin 27° का उपयोग करें, cos 27° का नहीं।",
  },
  Q33: {
    answer: "B",
    topic: "Algebra",
    formula: "(4x − 6) / (5x − 6) = 2/3",
    explanationEn: "Present ages 4x and 5x. Six years ago: (4x − 6)/(5x − 6) = 2/3 ⇒ x = 3. Sweeta = 12 years.",
    explanationHi: "स्वीटा की वर्तमान आयु = 12 वर्ष।",
    commonMistakeEn: "Adding 6 years instead of subtracting, or reporting Suman’s age 15.",
    commonMistakeHi: "6 वर्ष बाद नहीं, 6 वर्ष पहले का अनुपात दिया गया है।",
  },
  Q34: {
    answer: "A",
    topic: "Mensuration",
    formula: "l = √(r² + h²); V = (1/3)πr²h",
    explanationEn:
      "r = 28 cm. (22/7)×28×l = 3080 ⇒ l = 35. h = √(35² − 28²) = 21.\nVolume = (1/3)×(22/7)×28×28×21 = 17248 cm³.",
    explanationHi: "r = 28, l = 35, h = 21। आयतन = 17248 cm³।",
    commonMistakeEn: "Using diameter 56 as the radius, which inflates the volume.",
    commonMistakeHi: "व्यास 56 cm है, त्रिज्या 28 cm लें।",
  },
};
