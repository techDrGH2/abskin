"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type Slide = { src: string; alt: string; caption: string };

export function GallerySlider({ items }: { items: readonly Slide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const move = useCallback((direction: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("figure");
    const gap = 16;
    const width = card ? card.getBoundingClientRect().width + gap : el.clientWidth;
    const max = el.scrollWidth - el.clientWidth;
    if (direction > 0 && el.scrollLeft + width >= max - 8) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (direction < 0 && el.scrollLeft <= 8) {
      el.scrollTo({ left: max, behavior: "smooth" });
      return;
    }
    el.scrollBy({ left: direction * width, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => move(1), 4200);
    return () => window.clearInterval(id);
  }, [move, paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted">Swipe or use the arrows</p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous clinic photos" onClick={() => move(-1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-teal-dark">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next clinic photos" onClick={() => move(1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal text-white">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <figure key={item.src} className="w-[84%] shrink-0 snap-start overflow-hidden rounded-[1.5rem] bg-white shadow-sm sm:w-[48%] lg:w-[32%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="px-4 py-3 text-sm font-medium">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
