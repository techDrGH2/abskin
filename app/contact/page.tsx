import { AppointmentForm } from "@/components/shared/AppointmentForm";
import { Locations } from "@/components/shared/Locations";
import { PageHero } from "@/components/shared/PageHero";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact AB Skin Clinic",
  description:
    "Contact AB Skin Clinic in KPHB or Manikonda, Hyderabad. Call 94949 46701 or 98489 99917, or send an appointment enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Speak with the clinic" text="Call the location you prefer, email the clinic, or send a WhatsApp enquiry. A message is not a confirmed booking." />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div>
          <p>
            Email{" "}
            <a className="font-semibold underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <p className="mt-4 text-sm text-muted">KPHB: 94949 46701 · Manikonda: 98489 99917</p>
          <div className="mt-6">
            <AppointmentForm />
          </div>
        </div>
        <div className="rounded-3xl bg-mint p-6 text-sm leading-7">
          <h2 className="text-2xl">Before you write</h2>
          <p className="mt-3">
            Share your name, phone number, preferred clinic, and the general concern. Avoid sending photographs of intimate areas or detailed medical records through WhatsApp unless the clinic asks for them through a channel you are comfortable with.
          </p>
        </div>
      </div>
      <Locations />
    </>
  );
}
