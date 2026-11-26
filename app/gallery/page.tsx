import { GalleryGrid } from "@/components/shared/GalleryGrid";
import { VideoGallery } from "@/components/shared/VideoGallery";
import { gallery, galleryVideos } from "@/data/home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Clinic Gallery",
  description:
    "Photographs and videos published by AB Skin Clinic, including treatment visuals and clinic equipment. Images are not a guarantee of results.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="hero-wash border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase shadow-sm">
            Gallery
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,4vw,3.4rem)] leading-tight tracking-tight text-ink">Our gallery</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Photographs and videos published by AB Skin Clinic. Before-and-after images show individual cases. They are not a promise of the same result.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <GalleryGrid items={[...gallery]} />
        <h2 className="mt-14 text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-ink">Video gallery</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Short films from the clinic’s YouTube channel. Select a video to play it.
        </p>
        <div className="mt-6">
          <VideoGallery videos={[...galleryVideos]} />
        </div>
      </div>
    </>
  );
}
