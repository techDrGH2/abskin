import { CTASection } from "@/components/shared/CTASection";
import { Locations } from "@/components/shared/Locations";
import { PageHero } from "@/components/shared/PageHero";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import Link from "next/link";

export const metadata = pageMeta({
  title: "About AB Skin Clinic in Hyderabad",
  description:
    "AB Skin Clinic is a dermatology practice in KPHB and Manikonda, Hyderabad, founded by Dr. S. Madhuri for skin, hair, and laser care.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A dermatology clinic for skin, hair, and laser care"
        text="AB Skin Clinic was founded by Dr. S. Madhuri and sees patients at KPHB Colony and near Manikonda."
      />
      <article className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/clinic/clinic-skin-care.webp" alt="Skin care visual published by AB Skin Clinic." className="frame w-full rounded-[2rem] object-cover" />
        <div className="prose-clinic">
          <h2>How the clinic describes its work</h2>
          <p>
            The practice focuses on dermatology, cosmetology, and trichology. Published services cover medical and cosmetic concerns, from acne and pigment to hair fall, peels, and laser procedures. The clinic states that treatment plans are individualized and that USFDA-approved laser equipment is used.
          </p>
          <p>
            Consultations are offered at two addresses in Hyderabad. KPHB is on the first floor of Triveni Towers, Road No. 1. The second clinic is at Alkapuri, near Neknampur and Manikonda. Each location has its own phone number.
          </p>
          <p>
            Care is led by <Link href="/doctor">Dr. S. Madhuri</Link>, whose qualifications are listed as MBBS, MD (DVL), DNB (DVL), and a fellowship in dermatosurgery and lasers. The clinic describes around 10 years in dermatology.
          </p>
          <h2>What a visit is for</h2>
          <p>
            A first visit is an assessment, not an automatic procedure. Some concerns are managed with skincare or medicine. Others may be suitable for a peel, laser, or injectable treatment. The doctor should explain why an option is being suggested and what it cannot do.
          </p>
          <p>
            You can review the <Link href="/services">service list</Link> or <a href={site.bookingUrl} target="_blank" rel="noreferrer">book an appointment</a>.
          </p>
        </div>
      </article>
      <Locations />
      <CTASection />
    </>
  );
}
