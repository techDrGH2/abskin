import { PageHero } from "@/components/shared/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms and Conditions",
  description: "Terms for using the AB Skin Clinic website and appointment enquiry form.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms" title="Terms and conditions" text="Using this website means you understand it provides information, not a confirmed medical booking." />
      <article className="prose-clinic mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p>Content on abskinclinics.com describes AB Skin Clinic and general dermatology topics. It is not a diagnosis or a promise of a particular result.</p>
        <h2>Appointments</h2>
        <p>The appointment form prepares a WhatsApp message. A consultation exists only after the clinic confirms a time. Fees, if any, are explained by the clinic and are not listed as fixed prices on this website.</p>
        <h2>Accuracy</h2>
        <p>Clinic addresses, phone numbers, hours, and doctor credentials are based on information published by the clinic. Hours can change. Please confirm before you travel.</p>
        <h2>Website use</h2>
        <p>You may not copy the site for another business or misuse enquiry channels. Links to maps, WhatsApp, and social pages are provided for convenience.</p>
      </article>
    </>
  );
}
