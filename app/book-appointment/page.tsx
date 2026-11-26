import { redirect } from "next/navigation";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book a Dermatology Consultation",
  description: "Book a consultation with Dr. S. Madhuri at AB Skin Clinic in KPHB or Manikonda, Hyderabad.",
  path: "/book-appointment",
});

export default function BookPage() {
  redirect(site.bookingUrl);
}
