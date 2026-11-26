import { CategoryPage } from "@/components/services/CategoryPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Laser Treatments in KPHB, Hyderabad",
  description:
    "Laser services at AB Skin Clinic include hair reduction, laser toning, carbon peel, and pigmentation lasers in KPHB and Manikonda.",
  path: "/laser-treatments",
});

export default function Page() {
  return (
    <CategoryPage
      category="laser"
      eyebrow="Laser"
      title="Laser treatments in Hyderabad"
      text="The clinic lists several laser procedures and states that USFDA-approved laser equipment is used. Settings and candidacy are decided in person."
    />
  );
}
