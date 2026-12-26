"use client";

import type { QuestionDiagram as Diagram } from "@/lib/types";

interface QuestionDiagramProps {
  diagrams: Diagram[];
}

export function QuestionDiagram({ diagrams }: QuestionDiagramProps) {
  if (diagrams.length === 0) return null;

  return (
    <div className="mt-4 space-y-3">
      {diagrams.map((diagram) => (
        <figure
          key={`${diagram.questionRef}-${diagram.description}`}
          className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/80 p-3"
        >
          <div
            className="flex justify-center [&_svg]:h-auto [&_svg]:max-h-64 [&_svg]:w-auto [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: diagram.svg }}
          />
          {diagram.description && (
            <figcaption className="mt-2 text-center text-[11px] leading-relaxed text-slate-500">
              {diagram.description}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
