import { PageHero } from "@/components/shared/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Medical Disclaimer",
  description: "Educational content on the AB Skin Clinic website does not replace an in-person dermatology consultation.",
  path: "/medical-disclaimer",
});

export default function DisclaimerPage() {
  return (
    <>
      <PageHero eyebrow="Disclaimer" title="Medical disclaimer" text="Information on this website is educational and does not create a doctor–patient relationship." />
      <article className="prose-clinic mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p>Articles and service pages explain common skin, hair, and laser concerns in general language. They cannot account for your history, medicines, or examination findings.</p>
        <p>Do not start, stop, or change treatment based only on this website. Procedures such as lasers, peels, botulinum toxin, fillers, PRP, and GFC have risks and are not suitable for everyone.</p>
        <p>Seek urgent care for rapidly changing lesions, severe pain, spreading infection, swelling of the lips or eyes, or breathing difficulty. For routine concerns, book a consultation at the KPHB or Manikonda clinic.</p>
        <p>Where the clinic has stated a fact, such as doctor qualifications or the use of USFDA-approved lasers, the page attributes that statement to the clinic. It is not an independent audit.</p>
      </article>
    </>
  );
}
