export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p className={`text-xs font-semibold tracking-[0.18em] uppercase ${light ? "text-foam" : "text-teal"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-2 text-[clamp(1.7rem,3vw,2.5rem)] leading-tight ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {text && <p className={`mt-3 text-base leading-7 ${light ? "text-white/85" : "text-muted"}`}>{text}</p>}
    </div>
  );
}
