import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export function CTASection({
  title = "Book a dermatology consultation",
  text = "Treatment suitability is decided after a professional assessment of your skin or hair concern.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="px-4 py-12 sm:px-6">
      <div className="band-dark mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 overflow-hidden rounded-[2rem] px-6 py-12 text-white sm:px-10 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-foam">KPHB and Manikonda</p>
          <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.4rem)] leading-tight">{title}</h2>
          <p className="mt-3 text-white/85">{text}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <a href="tel:+919494946701" className="inline-flex items-center gap-2">
              <Phone size={15} aria-hidden="true" /> 94949 46701
            </a>
            <a href="tel:+919848999917" className="inline-flex items-center gap-2">
              <Phone size={15} aria-hidden="true" /> 98489 99917
            </a>
          </div>
        </div>
        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-semibold text-teal-dark"
        >
          Book a Consultation
        </a>
      </div>
    </section>
  );
}