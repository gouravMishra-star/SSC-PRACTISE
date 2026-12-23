"use client";

import type { Language } from "@/lib/types";

interface LanguageSwitcherProps {
  value: Language;
  onChange: (lang: Language) => void;
  compact?: boolean;
}

const OPTIONS: { id: Language; label: string; shortLabel: string }[] = [
  { id: "en", label: "English", shortLabel: "EN" },
  { id: "hi", label: "हिन्दी", shortLabel: "हिन्दी" },
  { id: "both", label: "Bilingual", shortLabel: "EN+HI" },
];

export function LanguageSwitcher({ value, onChange, compact = false }: LanguageSwitcherProps) {
  return (
    <div
      className="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5"
      role="group"
      aria-label="Language selection"
    >
      {OPTIONS.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
              active
                ? "bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200/80"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {compact ? opt.shortLabel : opt.label}
          </button>
        );
      })}
    </div>
  );
}
