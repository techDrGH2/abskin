import { CategoryPage } from "@/components/services/CategoryPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hair Treatments in Hyderabad",
  description:
    "Hair-loss consultations at AB Skin Clinic in Hyderabad include PRP and GFC, offered after the cause of shedding is assessed.",
  path: "/hair-treatments",
});

export default function Page() {
  return (
    <CategoryPage
      category="hair"
      eyebrow="Hair"
      title="Hair treatments in Hyderabad"
      text="PRP and GFC are the named hair procedures on the clinic menu. The cause of hair fall is reviewed before either is suggested."
    />
  );
}
