import type { Metadata } from "next";
import { site } from "./site";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

function fullTitle(title: string) {
  const cleaned = title.replace(/\s*\|\s*AB Skin Clinic\s*$/i, "").replace(/\s*\|\s*AB Skin\s*$/i, "");
  return `${cleaned} | AB Skin Clinic`;
}

export function pageMeta({ title, description, path, image, noIndex }: MetaInput): Metadata {
  const url = `${site.url}${path}`;
  const ogImage = image || "/images/clinic/clinic-skin-care.webp";
  const titled = fullTitle(title);
  return {
    title: { absolute: titled },
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: titled,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: titled,
      description,
      images: [ogImage],
    },
  };
}
