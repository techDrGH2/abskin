import { CategoryPage } from "@/components/services/CategoryPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Skin Treatments in KPHB and Manikonda",
  description:
    "Skin treatments at AB Skin Clinic include acne scars, chemical peels, pigment care, mole and wart removal, and anti-ageing options in Hyderabad.",
  path: "/skin-treatments",
});

export default function Page() {
  return (
    <CategoryPage
      category="skin"
      eyebrow="Skin"
      title="Skin treatments in Hyderabad"
      text="From acne scars and open pores to peels, pigment, and lesion removal, these are the skin services published by AB Skin Clinic."
    />
  );
}
