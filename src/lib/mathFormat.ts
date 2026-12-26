/**
 * Converts plain-text OCR math expressions (like `sqrt(3)`, `x^2`, `theta`, `pi`, `!=`)
 * into clean, readable Unicode math strings without altering Hindi/English prose.
 */
const SUPERSCRIPT_MAP: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
  "+": "⁺",
  "-": "⁻",
  "(": "⁽",
  ")": "⁾",
  n: "ⁿ",
  x: "ˣ",
  y: "ʸ",
};

function toSuperscript(expr: string): string {
  return expr
    .split("")
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join("");
}

export function formatMathText(input: string): string {
  if (!input) return "";

  let s = input;

  // Replace common symbols & keywords
  s = s.replace(/\bcuberoot\(/g, "∛(");
  s = s.replace(/\bsqrt\(/g, "√(");
  s = s.replace(/\bpi\b/g, "π");
  s = s.replace(/\btheta\b/g, "θ");
  s = s.replace(/\bmu\b/g, "μ");
  s = s.replace(/!=/g, "≠");
  s = s.replace(/<=/g, "≤");
  s = s.replace(/>=/g, "≥");
  s = s.replace(/=>/g, "⇒");

  // Parenthesized exponents like 2^(x+3), (9/10)^3, cm^2
  s = s.replace(/\^\(([^)]+)\)/g, (_m, inner: string) => {
    const converted = toSuperscript(inner);
    return converted === inner ? `^(${inner})` : converted;
  });

  // Simple exponents like ^2, ^3, ^10, ^x, ^(n-x)
  s = s.replace(/\^(-?[0-9]+|[nxy])\b/g, (_m, inner: string) => toSuperscript(inner));

  // Multiplication asterisks inside math tokens (avoid breaking plain prose)
  const leftToken = String.raw`(\d|\)|[a-zA-Zθπ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁽⁾ⁿˣʸ])`;
  const rightToken = String.raw`(\d|\(|√|[a-zA-Zθπ])`;
  const multRe = new RegExp(`${leftToken}\\s*\\*\\s*${rightToken}`, "g");
  // Repeat so chained multiplications like a * b * c all convert
  s = s.replace(multRe, "$1 × $2");
  s = s.replace(multRe, "$1 × $2");

  // Fix awkward double spaces created around ×
  s = s.replace(/\s{2,}/g, " ");

  return s.trim();
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;

  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
