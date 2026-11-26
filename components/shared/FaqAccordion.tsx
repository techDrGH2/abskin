"use client";

import { useState } from "react";
import type { Faq } from "@/lib/content";

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-sm">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.question}>
            <h3>
              <button
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-base font-medium"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : index)}
              >
                {item.question}
                <span aria-hidden="true">{expanded ? "–" : "+"}</span>
              </button>
            </h3>
            {expanded && <div className="px-5 pb-4 text-sm leading-7 text-muted whitespace-pre-line">{item.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}
