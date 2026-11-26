"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  { href: "/about", label: "About" },
  { href: "/doctor", label: "Doctor" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blogs", label: "Blogs" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services", label: "All services" },
  { href: "/skin-treatments", label: "Skin treatments" },
  { href: "/hair-treatments", label: "Hair treatments" },
  { href: "/laser-treatments", label: "Laser treatments" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur ${compact ? "shadow-sm" : ""}`}>
      <div className={`mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 ${compact ? "h-16" : "h-20"}`}>
        <Link href="/" className="shrink-0" aria-label="AB Skin Clinic home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo/ab-skin-clinic-logo.png"
            alt="AB Skin Clinic"
            width={180}
            height={60}
            className={compact ? "h-10 w-auto" : "h-12 w-auto"}
          />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className="inline-flex items-center gap-1 text-sm font-medium"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((value) => !value)}
            >
              Services <ChevronDown size={16} aria-hidden="true" />
            </button>
            {servicesOpen && (
              <div id="services-menu" className="absolute left-0 top-full w-56 rounded-2xl border border-line bg-white p-2 shadow-lg">
                {serviceLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="block rounded-xl px-3 py-2 text-sm hover:bg-mint">
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium hover:text-teal">
              {item.label}
            </Link>
          ))}
          <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white shadow-md shadow-teal/25">
            Book Appointment
          </a>
        </nav>
        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="border-t border-line bg-white lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4" aria-label="Mobile">
            <p className="px-2 pb-1 text-xs font-semibold tracking-wide text-muted uppercase">Services</p>
            {serviceLinks.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-2 py-3 text-base" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            {links.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-2 py-3 text-base" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-teal font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Book Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
