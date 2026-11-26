import { getBlogs, getServices } from "@/lib/content";
import { site } from "@/lib/site";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> Dermatology clinic in KPHB and Manikonda, Hyderabad, led by Dr. S. Madhuri.`,
    "",
    `${site.url}/`,
    `${site.url}/doctor`,
    `${site.url}/about`,
    `${site.url}/contact`,
    `${site.url}/book-appointment`,
    `${site.url}/skin-treatments`,
    `${site.url}/hair-treatments`,
    `${site.url}/laser-treatments`,
    `${site.url}/medical-disclaimer`,
    ...getServices().map((service) => `${site.url}/services/${service.slug}`),
    ...getBlogs().map((blog) => `${site.url}/blogs/${blog.slug}`),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
