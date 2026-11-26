import { ServiceCards } from "@/components/services/ServiceCards";
import { CTASection } from "@/components/shared/CTASection";
import { PageHero } from "@/components/shared/PageHero";
import { getServices, type Category } from "@/lib/content";

export function CategoryPage({
  category,
  eyebrow,
  title,
  text,
}: {
  category: Category;
  eyebrow: string;
  title: string;
  text: string;
}) {
  const services = getServices().filter((service) => service.category === category);
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} text={text} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ServiceCards services={services} />
      </div>
      <CTASection />
    </>
  );
}
