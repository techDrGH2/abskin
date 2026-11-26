import Link from "next/link";
import { Blocks } from "@/components/shared/RichText";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { Locations } from "@/components/shared/Locations";
import { CTASection } from "@/components/shared/CTASection";
import { getBlog, getService, type ServiceDoc } from "@/lib/content";
import { doctor, site } from "@/lib/site";

export function ServiceView({ service }: { service: ServiceDoc }) {
  const related = service.related
    .map((slug) => getService(slug))
    .filter((item): item is ServiceDoc => Boolean(item));
  const blogs = service.blogs.map((slug) => getBlog(slug)).filter(Boolean);
  const categoryHref =
    service.category === "hair" ? "/hair-treatments" : service.category === "laser" ? "/laser-treatments" : "/skin-treatments";

  return (
    <>
      <section className="band-dark relative overflow-hidden text-white">
        <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-white/10" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div>
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Services", href: "/services" },
                { name: service.categoryLabel, href: categoryHref },
                { name: service.title, href: `/services/${service.slug}` },
              ]}
            />
            <p className="mt-5 text-xs font-semibold tracking-[0.16em] uppercase text-foam">{service.categoryLabel}</p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3.2rem)] leading-tight">{service.h1}</h1>
            <p className="mt-4 max-w-xl text-white/85">{service.intro}</p>
            <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-5 font-semibold text-teal-dark">
              Book Consultation
            </a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={service.image}
            alt={service.imageAlt}
            width={720}
            height={480}
            loading="lazy"
            className="frame aspect-[4/3] w-full rounded-[1.75rem] object-cover"
          />
        </div>
      </section>
      <article className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          {service.sections.map((section) => (
            <section key={section.heading} className="mt-8">
              <h2 className="text-[clamp(1.4rem,2vw,1.9rem)]">{section.heading}</h2>
              <Blocks blocks={section.blocks} />
            </section>
          ))}
          {service.faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-4 text-[clamp(1.4rem,2vw,1.9rem)]">Frequently asked questions</h2>
              <FaqAccordion items={service.faqs} />
            </section>
          )}
        </div>
        <aside className="h-fit rounded-[1.75rem] border border-line bg-mint p-5 shadow-sm lg:sticky lg:top-28">
          <p className="text-sm font-semibold text-teal-dark">Concerns often discussed</p>
          <ul className="mt-3 space-y-2 text-sm">
            {service.concerns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link href="/doctor" className="mt-5 block text-sm font-semibold underline">
            {doctor.name}
          </Link>
          <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-teal px-4 text-sm font-semibold text-white">
            Request a consultation
          </a>
        </aside>
      </article>
      {related.length > 0 && (
        <section className="bg-sand">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h2 className="text-3xl">Related treatments</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/services/${item.slug}`} className="lift rounded-[1.5rem] border border-line bg-white p-5 shadow-sm">
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.card}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      {blogs.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="text-3xl">Related reading</h2>
          <ul className="mt-4 space-y-3">
            {blogs.map((blog) =>
              blog ? (
                <li key={blog.slug}>
                  <Link href={`/blogs/${blog.slug}`} className="font-medium underline">
                    {blog.title}
                  </Link>
                </li>
              ) : null,
            )}
          </ul>
        </section>
      )}
      <Locations />
      <CTASection />
    </>
  );
}
