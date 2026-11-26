import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceDoc } from "@/lib/content";

export function ServiceCards({ services }: { services: ServiceDoc[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <article key={service.slug} className="group lift flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-sm">
          <Link href={`/services/${service.slug}`} className="block overflow-hidden bg-foam">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={service.image}
              alt={service.imageAlt}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
          </Link>
          <div className="flex flex-1 flex-col p-5">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-teal uppercase">{service.categoryLabel}</p>
            <h3 className="mt-2 font-sans text-lg font-semibold leading-snug text-ink">
              <Link href={`/services/${service.slug}`} className="hover:text-teal-dark">
                {service.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-muted">{service.card}</p>
            <Link
              href={`/services/${service.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark"
            >
              View treatment
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
