"use client";

import type { Language, QuestionTable } from "@/lib/types";

interface FrequencyTableProps {
  table: QuestionTable;
  language: Language;
}

export function FrequencyTable({ table, language }: FrequencyTableProps) {
  const intervalLabel =
    language === "hi"
      ? "वर्ग अंतराल"
      : language === "both"
        ? "Class Interval / वर्ग अंतराल"
        : "Class Interval";

  const freqLabel =
    language === "hi"
      ? "बारंबारता"
      : language === "both"
        ? "Frequency / बारंबारता"
        : "Frequency";

  const total =
    table.total_frequency ?? table.frequencies.reduce((sum, value) => sum + value, 0);

  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[280px] border-collapse text-sm">
        <thead>
          <tr className="bg-slate-100 text-slate-700">
            <th className="border-b border-slate-200 px-3 py-2.5 text-left font-semibold">
              {intervalLabel}
            </th>
            <th className="border-b border-slate-200 px-3 py-2.5 text-right font-semibold">
              {freqLabel}
            </th>
          </tr>
        </thead>
        <tbody>
          {table.class_intervals.map((interval, idx) => (
            <tr key={`${interval}-${idx}`} className="text-slate-900">
              <td className="border-b border-slate-100 px-3 py-2 text-left font-medium tabular-nums">
                {interval}
              </td>
              <td className="border-b border-slate-100 px-3 py-2 text-right font-medium tabular-nums">
                {table.frequencies[idx] ?? "—"}
              </td>
            </tr>
          ))}
          <tr className="bg-slate-50 text-slate-800">
            <td className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide">
              {language === "hi" ? "कुल" : "Total"}
            </td>
            <td className="px-3 py-2 text-right text-xs font-bold tabular-nums">{total}</td>
          </tr>
        </tbody>
      </table>
      {table.note && (
        <p className="border-t border-slate-100 px-3 py-2 text-[11px] leading-relaxed text-slate-500">
          {table.note}
        </p>
      )}
    </div>
  );
}
