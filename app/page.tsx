import Link from "next/link";
import { ArrowRight, Clock, Heart, MapPin, MessageCircle, Phone, RefreshCw, Shield, Sparkles, Stethoscope } from "lucide-react";
import { CTASection } from "@/components/shared/CTASection";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { GallerySlider } from "@/components/shared/GallerySlider";
import { Locations } from "@/components/shared/Locations";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { gallery, homeFaqs } from "@/data/home";
import { getBlogs, getServices, type Category } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { doctor, hours, locations, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Dermatologist in KPHB and Manikonda, Hyderabad",
  description:
    "AB Skin Clinic offers skin, hair, and laser consultations in KPHB and Manikonda with Dr. S. Madhuri. Book a dermatology visit in Hyderabad.",
  path: "/",
  image: "/images/doctor/dr-madhuri-consultation.jpg",
});

const careCards = [
  {
    href: "/skin-treatments",
    title: "Skin care",
    text: "Acne scars, pigment, peels, moles, warts, and ageing concerns.",
    image: "/images/services/acne-scar-treatment.webp",
    alt: "Close portrait showing acne on one side of the face and clearer skin on the other.",
  },
  {
    href: "/hair-treatments",
    title: "Hair care",
    text: "Hair-loss evaluation with PRP and GFC listed as treatment options.",
    image: "/images/services/gfc-for-hair.webp",
    alt: "Scalp treatment with a syringe during a hair consultation.",
  },
  {
    href: "/laser-treatments",
    title: "Laser treatments",
    text: "Hair reduction, toning, carbon peel, and pigment lasers.",
    image: "/images/services/laser-toning.webp",
    alt: "Laser handpiece used on the lower leg during a treatment.",
  },
  {
    href: "/services/botox-and-fillers",
    title: "Cosmetic dermatology",
    text: "Anti-ageing care, including botulinum toxin and fillers when suitable.",
    image: "/images/services/botox-and-fillers.webp",
    alt: "Cosmetic dermatology treatment around the eye area.",
  },
];

const steps = [
  ["Choose a consultation", "Pick KPHB or Manikonda and share the concern you want reviewed."],
  ["Discuss the concern", "Explain symptoms, products, and any previous treatment."],
  ["Receive an assessment", "The dermatologist examines the skin or scalp and explains suitable options."],
  ["Follow the plan", "If treatment is advised, aftercare and review visits are explained. Suitability is individual."],
];

const reasons = [
  { Icon: Heart, title: "Individual consultations", text: "Plans start with the concern in front of the doctor, not a fixed package." },
  { Icon: Shield, title: "Evidence-informed choices", text: "Procedures are discussed with their limits, not as guaranteed outcomes." },
  { Icon: MessageCircle, title: "Clear explanations", text: "Patients on the clinic site describe time taken to explain options." },
  { Icon: RefreshCw, title: "Listed technology", text: "The clinic states that USFDA-approved laser equipment is used." },
  { Icon: MapPin, title: "Two neighbourhood clinics", text: "KPHB and Manikonda each have a published phone number." },
  { Icon: Clock, title: "Follow-up matters", text: "Pigment, scars, and hair concerns often need review rather than a single visit." },
];

const menus: { id: Category; label: string; href: string; text: string; input: string; panel: string }[] = [
  {
    id: "skin",
    label: "Skin",
    href: "/skin-treatments",
    text: "Acne, pigment, peels, and lesion care.",
    input: "peer/skin",
    panel: "peer-checked/skin:grid",
  },
  {
    id: "hair",
    label: "Hair",
    href: "/hair-treatments",
    text: "Shedding, density, PRP, and GFC.",
    input: "peer/hair",
    panel: "peer-checked/hair:grid",
  },
  {
    id: "laser",
    label: "Laser",
    href: "/laser-treatments",
    text: "Hair reduction, toning, and pigment lasers.",
    input: "peer/laser",
    panel: "peer-checked/laser:grid",
  },
];

function shortTitle(title: string) {
  return title.replace(/ in Hyderabad$/i, "");
}

export default function HomePage() {
  const services = getServices();
  const spotlight = ["acne-scar-treatment", "laser-hair-reduction", "gfc-for-hair", "pigmentation-reduction-laser"]
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service) => service !== undefined);
  const blogs = getBlogs().slice(0, 3);

  return (
    <>
      <section className="hero-wash" id="top">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase shadow-sm">
              Dermatology clinic in Hyderabad
            </p>
            <h1 className="mt-5 max-w-xl text-[clamp(2.35rem,4.4vw,3.7rem)] leading-[1.08] tracking-tight text-ink">
              Expert dermatology care for healthier skin and hair
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted">
              Skin, hair, and laser consultations with Dr. S. Madhuri at AB Skin Clinic, KPHB and Manikonda.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white shadow-md shadow-teal/25">
                Book a Consultation
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <Link href="/services" className="inline-flex min-h-12 items-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink">
                Explore Treatments
              </Link>
            </div>
            <ul className="mt-8 grid gap-3 text-sm text-muted sm:grid-cols-2">
              <li className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-teal" aria-hidden="true" />
                Two clinics in Hyderabad
              </li>
              <li className="inline-flex items-center gap-2">
                <Clock size={16} className="text-teal" aria-hidden="true" />
                Monday to Saturday
              </li>
            </ul>
          </div>
          <div className="rounded-[2rem] bg-white p-3 shadow-[0_24px_60px_rgba(14,79,76,0.12)] ring-1 ring-black/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/clinic/skin-concerns-hero.png"
              alt="Illustration of common skin concerns, including dryness, acne, and visible pores."
              width={900}
              height={560}
              fetchPriority="high"
              className="aspect-[5/4] w-full rounded-[1.35rem] bg-sand object-contain"
            />
            <div className="grid gap-3 p-3 sm:grid-cols-2">
              {locations.map((location) => (
                <a key={location.id} href={`tel:${location.phoneTel}`} className="rounded-2xl bg-mint px-4 py-3">
                  <p className="text-xs font-semibold tracking-wide text-teal uppercase">{location.short}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                    <Phone size={14} aria-hidden="true" />
                    {location.phoneDisplay}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Clinic facts" className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-sm md:grid-cols-4">
          {[
            { Icon: Stethoscope, title: "MBBS, MD, DNB", text: "Dr. S. Madhuri, with a lasers fellowship" },
            { Icon: Sparkles, title: "Skin, hair, laser", text: "Treatment groups on the clinic menu" },
            { Icon: MapPin, title: "KPHB and Manikonda", text: "Two consultation addresses" },
            { Icon: Clock, title: "Two daily sessions", text: "Morning and evening, Sunday closed" },
          ].map(({ Icon, title, text }, index) => (
            <article key={title} className={`flex gap-3 p-5 ${index > 0 ? "md:border-l md:border-line" : ""} ${index > 0 ? "border-t border-line md:border-t-0" : ""}`}>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-foam text-teal">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-sans text-sm font-semibold text-ink">{title}</h2>
                <p className="mt-1 text-sm leading-5 text-muted">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" id="care">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Care areas" title="Skin, hair, and laser care" text="Choose a group, then read the treatment page. A consultation decides what is appropriate." />
          <Link href="/services" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-teal-dark">
            All services <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {careCards.map((card) => (
            <article key={card.href} className="lift overflow-hidden rounded-[1.6rem] border border-line bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={card.image} alt={card.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-5">
                <h3 className="font-sans text-lg font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{card.text}</p>
                <Link href={card.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-dark">
                  Learn more <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sand" id="services">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Treatment menu"
              title="Every listed service"
              text="Each name opens its own page. This is the clinic’s published list. A consultation decides what is appropriate."
            />
            <Link href="/services" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-teal-dark">
              All services <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 overflow-hidden rounded-[1.6rem] border border-line bg-white shadow-sm">
            {menus.map((menu, index) => (
              <input
                key={menu.id}
                id={`menu-${menu.id}`}
                type="radio"
                name="treatment-menu"
                defaultChecked={index === 0}
                className={`${menu.input} sr-only`}
              />
            ))}
            <div
              className="flex gap-1 border-b border-line bg-sand/80 p-2 peer-checked/skin:[&_label[for=menu-skin]]:bg-white peer-checked/skin:[&_label[for=menu-skin]]:text-ink peer-checked/skin:[&_label[for=menu-skin]]:shadow-sm peer-checked/hair:[&_label[for=menu-hair]]:bg-white peer-checked/hair:[&_label[for=menu-hair]]:text-ink peer-checked/hair:[&_label[for=menu-hair]]:shadow-sm peer-checked/laser:[&_label[for=menu-laser]]:bg-white peer-checked/laser:[&_label[for=menu-laser]]:text-ink peer-checked/laser:[&_label[for=menu-laser]]:shadow-sm"
              role="tablist"
              aria-label="Treatment categories"
            >
              {menus.map((menu) => {
                const count = services.filter((service) => service.category === menu.id).length;
                return (
                  <label
                    key={menu.id}
                    htmlFor={`menu-${menu.id}`}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted"
                  >
                    {menu.label}
                    <span className="rounded-full bg-foam px-2 py-0.5 text-[11px] font-semibold text-teal-dark">{count}</span>
                  </label>
                );
              })}
            </div>
            {menus.map((menu) => {
              const items = services.filter((service) => service.category === menu.id);
              return (
                <div key={menu.id} className={`hidden gap-6 p-5 sm:p-6 ${menu.panel}`}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <p className="max-w-xl text-sm leading-6 text-muted">{menu.text}</p>
                    <Link href={menu.href} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-teal-dark">
                      View {menu.label.toLowerCase()} care
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="group flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-sm font-medium text-ink hover:border-teal/30 hover:bg-mint hover:text-teal-dark"
                        >
                          {shortTitle(service.title)}
                          <ArrowRight size={14} className="shrink-0 text-teal opacity-50 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" id="doctor">
        <div className="grid items-center gap-10 rounded-[2rem] bg-mint p-6 sm:p-10 lg:grid-cols-[280px_1fr]">
          <div className="mx-auto h-64 w-64 overflow-hidden rounded-full bg-white p-2 shadow-sm sm:h-72 sm:w-72">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={doctor.image} alt={doctor.imageAlt} loading="lazy" className="h-full w-full rounded-full object-cover object-[center_18%]" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">Dermatologist</p>
            <h2 className="mt-2 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight text-ink">{doctor.name}</h2>
            <p className="mt-2 text-sm font-semibold text-ink">{doctor.role}</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              {doctor.qualifications}. The clinic describes around 10 years in dermatology, with interests in dermatology, cosmetology, and trichology.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {doctor.specialties.map((item) => (
                <li key={item} className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-teal-dark">
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/doctor" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-teal px-5 text-sm font-semibold text-white">
              Meet Our Dermatologist
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white" id="why">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-8">
          <SectionHeading eyebrow="Why visit" title="Care that starts with an examination" text="AB Skin Clinic sees patients for skin, hair, and laser concerns at two Hyderabad locations." />
          <div className="grid gap-px overflow-hidden rounded-[1.6rem] border border-line bg-line sm:grid-cols-2">
            {reasons.map(({ Icon, title, text }) => (
              <article key={title} className="bg-white p-5">
                <Icon className="text-teal" size={18} aria-hidden="true" />
                <h3 className="mt-3 font-sans text-base font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mint" id="treatments">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Spotlight" title="Treatments people ask about" />
            <Link href="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-teal-dark">
              Browse the menu <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {spotlight.map((service) => (
              <article key={service.slug} className="lift grid overflow-hidden rounded-[1.6rem] bg-white shadow-sm sm:grid-cols-[180px_1fr]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={service.image} alt={service.imageAlt} loading="lazy" className="h-44 w-full object-cover sm:h-full" />
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-wide text-teal uppercase">{service.categoryLabel}</p>
                  <h3 className="mt-1 font-sans text-xl font-semibold text-ink">{shortTitle(service.title)}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{service.intro}</p>
                  <Link href={`/services/${service.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal-dark">
                    Read about this treatment <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" id="visit">
        <SectionHeading eyebrow="Visit" title="How a consultation works" text="Hours are the same published schedule at both clinics." />
        <ol className="mt-6 flex flex-wrap gap-2 text-sm text-muted">
          {hours.map((slot) => (
            <li key={slot.days + slot.time} className="rounded-full border border-line px-3 py-1.5">
              {slot.days}: {slot.time}
            </li>
          ))}
        </ol>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map(([title, text], index) => (
            <li key={title} className="rounded-[1.6rem] border border-line bg-white p-5">
              <span className="font-sans text-sm font-semibold tracking-wide text-teal">0{index + 1}</span>
              <h3 className="mt-3 font-sans text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-sand" id="gallery">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Gallery" title="Photographs from the clinic" text="Images published by AB Skin Clinic. They are not a promise of identical results." />
            <Link href="/gallery" className="inline-flex items-center gap-1 text-sm font-semibold text-teal-dark">
              View the gallery <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8">
            <GallerySlider items={gallery} />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white" id="journal">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Journal" title="Notes on skin and hair" />
            <Link href="/blogs" className="inline-flex items-center gap-1 text-sm font-semibold text-teal-dark">
              All articles <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {blogs.map((blog) => (
              <article key={blog.slug} className="lift overflow-hidden rounded-[1.6rem] border border-line bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={blog.image} alt={blog.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <div className="p-5">
                  <time dateTime={blog.date} className="text-xs text-muted">
                    {new Date(blog.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                  </time>
                  <h3 className="mt-2 font-sans text-lg font-semibold leading-snug text-ink">{blog.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{blog.excerpt}</p>
                  <Link href={`/blogs/${blog.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-dark">
                    Read article <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.75fr_1.25fr]" id="questions">
        <SectionHeading eyebrow="Questions" title="Common questions" text="Short answers from the clinic’s published information. Your own plan is decided in person." />
        <FaqAccordion items={homeFaqs} />
      </section>

      <Locations />
      <CTASection />
    </>
  );
}
