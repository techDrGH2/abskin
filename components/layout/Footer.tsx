import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { hours, locations, site } from "@/lib/site";
import { getServices } from "@/lib/content";

const visitLinks = [
  { href: "/about", label: "About the clinic" },
  { href: "/doctor", label: "Dr. S. Madhuri" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

function SocialIcon({ name }: { name: "instagram" | "facebook" | "youtube" }) {
  const paths = {
    instagram:
      "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.2A4.8 4.8 0 1 0 16.8 12 4.8 4.8 0 0 0 12 7.2zm6.3-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1zM12 9.2A2.8 2.8 0 1 1 9.2 12 2.8 2.8 0 0 1 12 9.2z",
    facebook: "M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z",
    youtube:
      "M23 12.2s0-3.2-.4-4.6a3 3 0 0 0-2.1-2.1C18.9 5 12 5 12 5s-6.9 0-8.5.5a3 3 0 0 0-2.1 2.1C1 9 1 12.2 1 12.2s0 3.2.4 4.6a3 3 0 0 0 2.1 2.1C5.1 19.4 12 19.4 12 19.4s6.9 0 8.5-.5a3 3 0 0 0 2.1-2.1c.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3z",
  };
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

const socials = [
  { href: site.instagram, label: "Instagram", name: "instagram" },
  { href: site.facebook, label: "Facebook", name: "facebook" },
  { href: site.youtube, label: "YouTube", name: "youtube" },
] as const;

function Heading({ children }: { children: string }) {
  return (
    <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-foam uppercase">{children}</h2>
  );
}

export function Footer() {
  const services = getServices().slice(0, 6);

  return (
    <footer className="relative overflow-hidden rounded-t-[10px] bg-[#102428] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_220px_at_8%_0%,rgba(21,117,111,0.45),transparent_70%),radial-gradient(480px_240px_at_100%_12%,rgba(231,244,241,0.12),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="flex flex-col gap-6 rounded-[10px] border border-white/10 bg-white/5 px-5 py-6 backdrop-blur-sm sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-foam uppercase">Consultations</p>
            <p className="mt-2 font-serif text-2xl leading-tight sm:text-3xl">Care for skin, hair, and laser concerns</p>
            <p className="mt-2 text-sm text-white/70">Two Hyderabad clinics. Suitability is confirmed after a professional assessment.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-teal-dark">
              Book appointment
            </a>
            <a href={`https://wa.me/${site.whatsappE164}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold">
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo/ab-skin-clinic-footer-logo.png"
            alt="AB Skin Clinic"
            width={160}
            height={54}
            loading="lazy"
            className="h-12 w-auto rounded-[10px] bg-white p-1.5 shadow-sm"
          />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            Dermatology, hair, and laser consultations led by Dr. S. Madhuri.
          </p>
          <ul className="mt-5 space-y-2 rounded-[10px] border border-white/10 bg-white/5 p-4 text-sm text-white/80">
            {hours.map((slot) => (
              <li key={slot.days + slot.time} className="flex items-start gap-2">
                <Clock size={14} className="mt-1 shrink-0 text-foam" aria-hidden="true" />
                <span>
                  {slot.days}
                  <span className="block text-white">{slot.time}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-2">
            {socials.map(({ href, label, name }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/85 transition hover:border-foam hover:bg-white hover:text-teal-dark"
              >
                <SocialIcon name={name} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <Heading>Services</Heading>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li><Link className="transition hover:text-white" href="/skin-treatments">Skin treatments</Link></li>
            <li><Link className="transition hover:text-white" href="/hair-treatments">Hair treatments</Link></li>
            <li><Link className="transition hover:text-white" href="/laser-treatments">Laser treatments</Link></li>
            {services.map((service) => (
              <li key={service.slug}>
                <Link className="transition hover:text-white" href={`/services/${service.slug}`}>{service.title}</Link>
              </li>
            ))}
            <li>
              <Link className="font-medium text-foam transition hover:text-white" href="/services">All services</Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <Heading>Visit</Heading>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            {visitLinks.map((link) => (
              <li key={link.href}>
                <Link className="transition hover:text-white" href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <Heading>Clinics</Heading>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {locations.map((location) => (
              <li key={location.id} className="rounded-[10px] border border-white/10 bg-white/5 p-4">
                <p className="font-medium text-white">{location.short}</p>
                <p className="mt-2 flex gap-2 leading-6">
                  <MapPin size={14} className="mt-1 shrink-0 text-foam" aria-hidden="true" />
                  <span>{location.address}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  <a href={`tel:${location.phoneTel}`} className="inline-flex items-center gap-1.5 transition hover:text-white">
                    <Phone size={14} aria-hidden="true" />
                    {location.phoneDisplay}
                  </a>
                  <a href={location.maps} target="_blank" rel="noreferrer" className="text-foam transition hover:text-white">
                    Directions
                  </a>
                </div>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 px-1 transition hover:text-white">
                <Mail size={14} aria-hidden="true" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            Copyright © {new Date().getFullYear()} AB Skin Clinic
            <span className="mx-2 text-white/30" aria-hidden="true">·</span>
            <a href="https://www.techdr.in/" target="_blank" rel="noreferrer" className="transition hover:text-white">
              Developed by TechDr
            </a>
          </p>
          <div className="flex flex-wrap gap-4">
            <Link className="transition hover:text-white" href="/privacy-policy">Privacy policy</Link>
            <Link className="transition hover:text-white" href="/terms-and-conditions">Terms and conditions</Link>
            <Link className="transition hover:text-white" href="/medical-disclaimer">Medical disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
