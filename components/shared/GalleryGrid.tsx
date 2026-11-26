"use client";

import { useEffect, useState } from "react";
import type { GalleryCategory } from "@/data/home";

const filters: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "clinic", label: "Clinic" },
  { id: "before-after", label: "Before and after" },
  { id: "machinery", label: "Machinery" },
];

export function GalleryGrid({
  items,
}: {
  items: { src: string; alt: string; caption: string; category: GalleryCategory }[];
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [active, setActive] = useState<number | null>(null);
  const visible = filter === "all" ? items : items.filter((item) => item.category === filter);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setFilter(item.id);
              setActive(null);
            }}
            className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold ${
              filter === item.id ? "bg-teal text-white" : "border border-line bg-white text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {visible.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className="overflow-hidden rounded-[1.25rem] border border-line bg-white text-left"
            onClick={() => setActive(index)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.alt} loading="lazy" className="aspect-square w-full object-cover" />
            <span className="block px-3 py-2 text-sm text-ink">{item.caption}</span>
          </button>
        ))}
      </div>
      {active !== null && visible[active] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4" role="dialog" aria-modal="true" aria-label={visible[active].caption}>
          <button className="absolute inset-0" aria-label="Close image" onClick={() => setActive(null)} />
          <figure className="relative z-10 max-h-[90vh] max-w-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={visible[active].src} alt={visible[active].alt} className="max-h-[80vh] w-full rounded-2xl object-contain" />
            <figcaption className="mt-2 text-center text-sm text-white">{visible[active].caption}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
