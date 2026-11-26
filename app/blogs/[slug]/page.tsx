import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import { Blocks } from "@/components/shared/RichText";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CTASection } from "@/components/shared/CTASection";
import { JsonLd } from "@/components/shared/JsonLd";
import { getBlog, getBlogs, getService, wordCount, type BlogDoc } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { doctor, site } from "@/lib/site";
import { articleData, breadcrumbData, faqData } from "@/lib/structured-data";

export function generateStaticParams() {
  return getBlogs().map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) return {};
  return pageMeta({
    title: blog.seoTitle,
    description: blog.seoDescription,
    path: `/blogs/${blog.slug}`,
    image: blog.image,
  });
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function readingMinutes(blog: BlogDoc) {
  const text = blog.sections
    .flatMap((section) => [
      section.heading,
      ...section.blocks.map((block) => (block.type === "ul" ? block.items.join(" ") : block.text)),
    ])
    .join(" ");
  return Math.max(3, Math.round(wordCount(`${blog.excerpt} ${text}`) / 200));
}

function articleFaqs(blog: BlogDoc) {
  const section = blog.sections.find((item) => /question/i.test(item.heading));
  if (!section) return [];
  const faqs: { question: string; answer: string }[] = [];
  let question = "";
  let answer: string[] = [];
  const push = () => {
    if (question && answer.length) faqs.push({ question, answer: answer.join(" ") });
  };
  for (const block of section.blocks) {
    if (block.type === "h3") {
      push();
      question = block.text;
      answer = [];
    } else if (block.type === "p") {
      answer.push(block.text);
    } else {
      answer.push(block.items.join(" "));
    }
  }
  push();
  return faqs;
}

function sectionId(heading: string, index: number) {
  const base = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${base || "section"}-${index}`;
}

export default async function BlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();

  const service = blog.service ? getService(blog.service) : undefined;
  const more = getBlogs()
    .filter((item) => item.slug !== blog.slug)
    .slice(0, 3);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blogs" },
    { name: blog.title, path: `/blogs/${blog.slug}` },
  ];
  const faqs = articleFaqs(blog);

  return (
    <>
      <JsonLd data={breadcrumbData(crumbs)} />
      <JsonLd data={articleData({ title: blog.title, description: blog.excerpt, path: `/blogs/${blog.slug}`, date: blog.date, image: blog.image })} />
      {faqs.length > 0 && <JsonLd data={faqData(faqs)} />}

      <article>
        <header className="band-dark relative overflow-hidden text-white">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-16 left-1/4 h-40 w-40 rounded-full bg-teal/50" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Breadcrumbs
                tone="light"
                items={crumbs.map((item) => ({ name: item.name, href: item.path }))}
              />
              <p className="mt-6 inline-flex rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase">
                Journal
              </p>
              <h1 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-tight">{blog.title}</h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{blog.excerpt}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={doctor.image} alt={doctor.imageAlt} className="h-7 w-7 rounded-full object-cover" />
                  {doctor.name}
                </span>
                <time dateTime={blog.date} className="rounded-full bg-white/10 px-3 py-1.5">
                  {formatDate(blog.date)}
                </time>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                  <Clock size={14} aria-hidden="true" />
                  {readingMinutes(blog)} min read
                </span>
              </div>
            </div>
            <div className="frame rounded-[2rem] bg-white/15 p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={blog.image}
                alt={blog.imageAlt}
                className="aspect-[4/3] w-full rounded-[1.6rem] object-cover"
              />
            </div>
          </div>
        </header>

        <div className="bg-[linear-gradient(180deg,#f4faf8_0%,#ffffff_18rem)]">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[1.5rem] border border-line bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">On this page</p>
                <nav aria-label="Article sections" className="mt-4">
                  <ol className="space-y-1">
                    {blog.sections.map((section, index) => (
                      <li key={sectionId(section.heading, index)}>
                        <a
                          href={`#${sectionId(section.heading, index)}`}
                          className="flex gap-3 rounded-xl px-2 py-2 text-sm leading-snug text-muted hover:bg-foam hover:text-teal-dark"
                        >
                          <span className="font-serif text-teal">{String(index + 1).padStart(2, "0")}</span>
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            <div className="min-w-0 max-w-3xl">
              {blog.sections.map((section, index) => (
                <section
                  key={sectionId(section.heading, index)}
                  id={sectionId(section.heading, index)}
                  className="scroll-mt-28 border-b border-line/80 py-8 first:pt-0 last:border-b-0"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal font-serif text-sm text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[clamp(1.45rem,2.4vw,1.9rem)] leading-tight text-ink">{section.heading}</h2>
                      <Blocks blocks={section.blocks} />
                    </div>
                  </div>
                </section>
              ))}

              <p className="mt-4 rounded-[1.5rem] border border-line bg-sand px-5 py-4 text-sm leading-6 text-muted">
                This article is general education from {site.name}. It is not a diagnosis or a treatment plan. Suitability is decided in a consultation.
              </p>

              {service && (
                <Link
                  href={`/services/${service.slug}`}
                  className="group mt-6 flex items-center gap-4 overflow-hidden rounded-[1.75rem] bg-teal-dark p-3 text-white shadow-lg shadow-teal-dark/20"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={service.image} alt={service.imageAlt} className="h-24 w-28 shrink-0 rounded-2xl object-cover" />
                  <span className="min-w-0 pr-2">
                    <span className="text-xs font-semibold tracking-[0.14em] text-foam uppercase">Related treatment</span>
                    <span className="mt-1 block font-serif text-xl leading-snug">{service.title}</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-foam">
                      View treatment
                      <ArrowRight size={14} aria-hidden="true" className="transition group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] leading-tight">More from the journal</h2>
              <Link href="/blogs" className="shrink-0 text-sm font-semibold text-teal-dark underline underline-offset-4">
                All articles
              </Link>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {more.map((item) => (
                <Link key={item.slug} href={`/blogs/${item.slug}`} className="group lift relative block min-h-64 overflow-hidden rounded-[1.75rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.imageAlt} className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-teal-dark via-teal-dark/35 to-transparent" />
                  <span className="relative flex h-full min-h-64 flex-col justify-end p-5 text-white">
                    <time dateTime={item.date} className="text-xs text-white/80">
                      {formatDate(item.date)}
                    </time>
                    <span className="mt-2 font-serif text-xl leading-snug">{item.title}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Talk through this concern"
        text="A dermatologist can review your skin or hair in person and explain which options, if any, fit."
      />
    </>
  );
}
