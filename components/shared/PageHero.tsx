export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow?: string;
  title: string;
  text: string;
}) {
  return (
    <section className="hero-wash relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-teal/10" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-foam" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        {eyebrow && (
          <p className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase shadow-sm">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.12] tracking-tight text-ink">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{text}</p>
      </div>
    </section>
  );
}
