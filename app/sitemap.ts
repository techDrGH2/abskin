import type { MetadataRoute } from "next";
import { getBlogs, getServices } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/about",
    "/doctor",
    "/services",
    "/skin-treatments",
    "/hair-treatments",
    "/laser-treatments",
    "/gallery",
    "/testimonials",
    "/blogs",
    "/contact",
    "/book-appointment",
    "/privacy-policy",
    "/terms-and-conditions",
    "/medical-disclaimer",
  ];
  const now = new Date();
  return [
    ...staticPaths.map((path) => ({
      url: `${site.url}${path || "/"}`,
      lastModified: now,
    })),
    ...getServices().map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      lastModified: now,
    })),
    ...getBlogs().map((blog) => ({
      url: `${site.url}/blogs/${blog.slug}`,
      lastModified: new Date(blog.date),
    })),
  ];
}
