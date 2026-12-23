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

  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[420px] border-collapse text-center text-sm">
        <thead>
          <tr className="bg-slate-100 text-slate-700">
            <th className="border-b border-r border-slate-200 px-3 py-2.5 text-left font-semibold">
              {intervalLabel}
            </th>
            {table.class_intervals.map((interval) => (
              <th
                key={interval}
                className="border-b border-r border-slate-200 px-3 py-2.5 font-semibold last:border-r-0 tabular-nums"
              >
                {interval}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="text-slate-900">
            <td className="border-r border-slate-200 bg-slate-50/70 px-3 py-2.5 text-left font-medium text-slate-700">
              {freqLabel}
            </td>
            {table.frequencies.map((freq, idx) => (
              <td
                key={`${table.class_intervals[idx]}-${freq}`}
                className="border-r border-slate-200 px-3 py-2.5 font-medium last:border-r-0 tabular-nums"
              >
                {freq}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
