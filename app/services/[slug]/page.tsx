import { notFound } from "next/navigation";
import { ServiceView } from "@/components/services/ServiceView";
import { JsonLd } from "@/components/shared/JsonLd";
import { getService, getServices } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { breadcrumbData, serviceData } from "@/lib/structured-data";

export function generateStaticParams() {
  return getServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMeta({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const categoryHref =
    service.category === "hair" ? "/hair-treatments" : service.category === "laser" ? "/laser-treatments" : "/skin-treatments";
  return (
    <>
      <JsonLd
        data={breadcrumbData([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.categoryLabel, path: categoryHref },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd data={serviceData({ name: service.title, description: service.intro, path: `/services/${service.slug}` })} />
      <ServiceView service={service} />
    </>
  );
}
