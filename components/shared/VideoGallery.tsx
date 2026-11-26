"use client";

import { useState } from "react";
import { Play } from "lucide-react";

export function VideoGallery({ videos }: { videos: { id: string; title: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((video) => (
        <article key={video.id} className="overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-sm">
          <div className="relative aspect-video bg-black">
            {active === video.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                className="absolute inset-0 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button
                type="button"
                className="absolute inset-0"
                onClick={() => setActive(video.id)}
                aria-label={`Play ${video.title}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  className="h-full w-full scale-[1.34] object-cover"
                />
                <span className="absolute inset-0 bg-black/20" />
                <span className="absolute top-1/2 left-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-teal shadow-lg">
                  <Play size={22} className="ml-0.5" aria-hidden="true" />
                </span>
              </button>
            )}
          </div>
          <h3 className="px-4 py-3 font-sans text-sm font-semibold leading-snug text-ink">{video.title}</h3>
        </article>
      ))}
    </div>
  );
}
