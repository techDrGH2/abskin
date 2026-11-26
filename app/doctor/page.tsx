import Link from "next/link";
import { CTASection } from "@/components/shared/CTASection";
import { JsonLd } from "@/components/shared/JsonLd";
import { pageMeta } from "@/lib/seo";
import { doctor, site } from "@/lib/site";
import { physicianData } from "@/lib/structured-data";

export const metadata = pageMeta({
  title: "Dr. S. Madhuri, Dermatologist in Hyderabad",
  description:
    "Dr. S. Madhuri is the founder of AB Skin Clinic. Qualifications listed by the clinic include MBBS, MD DVL, DNB DVL, and a fellowship in dermatosurgery and lasers.",
  path: "/doctor",
  image: doctor.image,
});

const blocks = [
  { title: "Qualifications", items: doctor.education },
  { title: "Experience listed by the clinic", items: doctor.experience },
  { title: "Publications", items: doctor.publications },
  { title: "Academic recognition listed by the clinic", items: doctor.awards },
];

export default function DoctorPage() {
  return (
    <>
      <JsonLd data={physicianData()} />
      <section className="hero-wash border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[auto_1fr] lg:gap-14 lg:py-20">
          <div className="mx-auto h-64 w-64 overflow-hidden rounded-full bg-white p-2 shadow-[0_20px_50px_rgba(14,79,76,0.12)] ring-1 ring-black/5 sm:h-80 sm:w-80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={doctor.image}
              alt={doctor.imageAlt}
              className="h-full w-full rounded-full object-cover object-[center_18%]"
            />
          </div>
          <div className="max-w-xl">
            <p className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase shadow-sm">
              Dermatologist
            </p>
            <h1 className="mt-5 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight tracking-tight text-ink">{doctor.name}</h1>
            <p className="mt-3 text-base font-medium text-ink">{doctor.role}</p>
            <p className="mt-3 text-sm leading-7 text-muted">{doctor.qualifications}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {doctor.specialties.map((item) => (
                <li key={item} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-muted">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-teal px-6 text-sm font-semibold text-white">
                Book a Consultation
              </a>
              <Link href="/services" className="inline-flex min-h-12 items-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink">
                View services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-ink">Professional background</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
          AB Skin Clinic describes Dr. Madhuri as a board-certified dermatologist and the clinic’s founder, with around 10 years in dermatology. Her published areas of work are dermatology, cosmetology, and trichology. She consults at the KPHB and Manikonda clinics. Treatment decisions are made after examination.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {blocks.map((block) => (
            <section key={block.title} className="rounded-[1.6rem] border border-line bg-white p-6">
              <h2 className="font-sans text-lg font-semibold text-ink">{block.title}</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
      <CTASection title="Consult Dr. S. Madhuri" />
    </>
  );
}
