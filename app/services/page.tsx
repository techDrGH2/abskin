import Link from "next/link";
import { ArrowRight, Sparkles, Sun, Waves } from "lucide-react";
import { ServiceCards } from "@/components/services/ServiceCards";
import { CTASection } from "@/components/shared/CTASection";
import { getServices, type Category } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Skin, Hair and Laser Services in Hyderabad",
  description:
    "Browse dermatology services at AB Skin Clinic, including acne scars, pigment lasers, hair treatments, and laser hair reduction in Hyderabad.",
  path: "/services",
});

const groups: {
  id: Category;
  title: string;
  text: string;
  href: string;
  Icon: typeof Sparkles;
}[] = [
  {
    id: "skin",
    title: "Skin treatments",
    text: "Acne scars, pigment, peels, pores, and lesion care.",
    href: "/skin-treatments",
    Icon: Sparkles,
  },
  {
    id: "hair",
    title: "Hair treatments",
    text: "Hair-loss evaluation, including PRP and GFC.",
    href: "/hair-treatments",
    Icon: Waves,
  },
  {
    id: "laser",
    title: "Laser treatments",
    text: "Hair reduction, toning, carbon peel, and pigment lasers.",
    href: "/laser-treatments",
    Icon: Sun,
  },
];

export default function ServicesPage() {
  const services = getServices();

  return (
    <>
      <section className="hero-wash border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase shadow-sm">
            Services
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.12] tracking-tight text-ink">
            Treatments offered at AB Skin Clinic
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Skin, hair, and laser options listed by the clinic in KPHB and Manikonda. A consultation decides which treatment, if any, fits your concern.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-teal px-6 text-sm font-semibold text-white shadow-md shadow-teal/25"
            >
              Book a Consultation
            </a>
            <p className="text-sm font-semibold text-teal-dark">{services.length} treatments</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {groups.map((group) => {
            const count = services.filter((service) => service.category === group.id).length;
            const Icon = group.Icon;
            return (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="lift flex gap-4 rounded-[1.6rem] border border-line bg-white p-5 shadow-sm"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foam text-teal">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-sans text-lg font-semibold text-ink">{group.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{group.text}</span>
                  <span className="mt-2 block text-xs font-semibold tracking-wide text-teal uppercase">{count} treatments</span>
                </span>
              </a>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-16 px-4 pb-14 sm:px-6">
        {groups.map((group) => {
          const items = services.filter((service) => service.category === group.id);
          if (!items.length) return null;
          return (
            <section key={group.id} id={group.id} className="scroll-mt-24">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
                    {items.length} {items.length === 1 ? "treatment" : "treatments"}
                  </p>
                  <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-ink">{group.title}</h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{group.text}</p>
                </div>
                <Link href={group.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark">
                  View category
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <ServiceCards services={items} />
            </section>
          );
        })}
      </div>
      <CTASection
        title="Not sure which treatment fits?"
        text="These pages describe published services. The dermatologist recommends care only after examining your skin or hair."
      />
    </>
  );
}
