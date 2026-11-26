"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

const concerns = [
  "Acne or acne scars",
  "Pigmentation",
  "Laser hair reduction",
  "Hair loss",
  "Chemical peel",
  "Mole or wart",
  "Anti-aging",
  "Other skin concern",
];

type Errors = Record<string, string>;

export function AppointmentForm({ services = concerns }: { services?: string[] }) {
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState("");
  const [waLink, setWaLink] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").replace(/\s/g, "");
    const email = String(form.get("email") || "").trim();
    const location = String(form.get("location") || "");
    const concern = String(form.get("concern") || "");
    const date = String(form.get("date") || "");
    const time = String(form.get("time") || "");
    const consent = form.get("consent");
    const nextErrors: Errors = {};
    if (name.length < 2) nextErrors.name = "Enter your name.";
    if (!/^[6-9]\d{9}$/.test(phone)) nextErrors.phone = "Enter a 10-digit Indian mobile number.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email or leave it blank.";
    if (!location) nextErrors.location = "Choose a clinic.";
    if (!concern) nextErrors.concern = "Choose a concern.";
    if (!date) nextErrors.date = "Choose a preferred date.";
    if (!time) nextErrors.time = "Choose a preferred time.";
    if (!consent) nextErrors.consent = "Consent is required before sending an enquiry.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSuccess("");
      return;
    }
    const text = [
      "Hello AB Skin Clinic, I would like to enquire about a consultation.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : "",
      `Clinic: ${location}`,
      `Concern: ${concern}`,
      `Preferred date: ${date}`,
      `Preferred time: ${time}`,
    ]
      .filter(Boolean)
      .join("\n");
    const link = `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(text)}`;
    setWaLink(link);
    setSuccess("Your enquiry is ready in WhatsApp. Send the message so the clinic can review it. This is not a confirmed appointment.");
    window.open(link, "_blank", "noopener,noreferrer");
  }

  const field = "mt-1 w-full rounded-xl border border-line bg-white px-3 py-3 text-base";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-[1.75rem] border border-line bg-white p-5 shadow-sm sm:p-7">
      <div>
        <label htmlFor="name" className="text-sm font-medium">Full name</label>
        <input id="name" name="name" autoComplete="name" className={field} />
        {errors.name && <p className="mt-1 text-sm text-red-700">{errors.name}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="text-sm font-medium">Phone</label>
          <input id="phone" name="phone" inputMode="tel" autoComplete="tel" className={field} />
          {errors.phone && <p className="mt-1 text-sm text-red-700">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">Email (optional)</label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} />
          {errors.email && <p className="mt-1 text-sm text-red-700">{errors.email}</p>}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="location" className="text-sm font-medium">Preferred clinic</label>
          <select id="location" name="location" className={field} defaultValue="">
            <option value="" disabled>Select a location</option>
            <option>KPHB</option>
            <option>Manikonda</option>
          </select>
          {errors.location && <p className="mt-1 text-sm text-red-700">{errors.location}</p>}
        </div>
        <div>
          <label htmlFor="concern" className="text-sm font-medium">Concern</label>
          <select id="concern" name="concern" className={field} defaultValue="">
            <option value="" disabled>Select a concern</option>
            {services.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          {errors.concern && <p className="mt-1 text-sm text-red-700">{errors.concern}</p>}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="text-sm font-medium">Preferred date</label>
          <input id="date" name="date" type="date" className={field} />
          {errors.date && <p className="mt-1 text-sm text-red-700">{errors.date}</p>}
        </div>
        <div>
          <label htmlFor="time" className="text-sm font-medium">Preferred time</label>
          <select id="time" name="time" className={field} defaultValue="">
            <option value="" disabled>Select a time</option>
            <option>Morning (10:00 am – 1:00 pm)</option>
            <option>Evening (6:00 pm – 8:30 pm)</option>
          </select>
          {errors.time && <p className="mt-1 text-sm text-red-700">{errors.time}</p>}
        </div>
      </div>
      <label className="flex items-start gap-3 text-sm leading-6">
        <input id="consent" name="consent" type="checkbox" className="mt-1 h-4 w-4" />
        <span>
          I agree to share these contact details so the clinic can respond to my enquiry. Read the{" "}
          <Link href="/privacy-policy" className="underline">privacy policy</Link>.
        </span>
      </label>
      {errors.consent && <p className="text-sm text-red-700">{errors.consent}</p>}
      <button type="submit" className="min-h-12 rounded-full bg-teal font-semibold text-white">
        Send enquiry on WhatsApp
      </button>
      {success && (
        <p className="rounded-2xl bg-mint p-4 text-sm leading-6" role="status">
          {success}{" "}
          {waLink && (
            <a href={waLink} className="underline" target="_blank" rel="noreferrer">
              Open WhatsApp
            </a>
          )}
        </p>
      )}
    </form>
  );
}
