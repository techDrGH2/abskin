import { PageHero } from "@/components/shared/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How AB Skin Clinic handles enquiry details shared by phone, email, or WhatsApp.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy policy" text="This note explains how appointment enquiries from this website are handled." />
      <article className="prose-clinic mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p>AB Skin Clinic, with clinics in KPHB and Manikonda, Hyderabad, uses contact details so the team can respond to appointment requests and questions.</p>
        <h2>What you may share</h2>
        <p>The enquiry form asks for your name, phone number, optional email, preferred clinic, general concern, and preferred time. If you continue on WhatsApp, that message is sent through WhatsApp under WhatsApp’s own terms. The website does not store the form in a clinic database.</p>
        <h2>How details are used</h2>
        <p>Details are used to reply about appointments and clinic services. They are not sold. Please avoid sending sensitive photographs or full medical histories until you are speaking with the clinic through a method you accept.</p>
        <h2>Calls and email</h2>
        <p>If you call 94949 46701 or 98489 99917, or email abskinandneurocentre@gmail.com, the clinic will use that information to respond.</p>
        <h2>Questions</h2>
        <p>Privacy questions can be sent to abskinandneurocentre@gmail.com.</p>
      </article>
    </>
  );
}
