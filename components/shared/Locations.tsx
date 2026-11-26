import { Clock, MapPin, Phone } from "lucide-react";
import { hours, locations, site } from "@/lib/site";

export function Locations() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">Visit</p>
        <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.4rem)]">Two clinics in Hyderabad</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {locations.map((location) => (
            <article key={location.id} className="lift rounded-[1.75rem] border border-line bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-foam text-teal-dark">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-2xl">{location.name}</h3>
                  <p className="mt-1 text-sm text-teal">{location.area}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">{location.address}</p>
              <p className="mt-4 inline-flex items-center gap-2 font-semibold text-teal-dark">
                <Phone size={16} aria-hidden="true" />
                <a href={`tel:${location.phoneTel}`}>{location.phoneDisplay}</a>
              </p>
              <ul className="mt-3 space-y-1 text-sm text-muted">
                {hours.map((slot) => (
                  <li key={slot.days + slot.time} className="flex items-start gap-2">
                    <Clock size={14} className="mt-1 shrink-0" aria-hidden="true" />
                    <span>
                      {slot.days}: {slot.time}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={location.maps} target="_blank" rel="noreferrer" className="rounded-full border border-line px-4 py-2 text-sm font-semibold">
                  Directions
                </a>
                <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white">
                  Book this clinic
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          Hours are published for the clinic. Branch-specific changes should be confirmed when you book.
        </p>
      </div>
    </section>
  );
}