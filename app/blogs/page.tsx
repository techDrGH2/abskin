import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { CTASection } from "@/components/shared/CTASection";
import { getBlogs, wordCount, type BlogDoc } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Dermatology Articles",
  description:
    "Educational articles from AB Skin Clinic on acne, pigment, lasers, hair fall, and everyday skin care in Hyderabad.",
  path: "/blogs",
});

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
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

function Meta({ blog }: { blog: BlogDoc }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-muted uppercase">
      <time dateTime={blog.date}>{formatDate(blog.date)}</time>
      <span className="inline-flex items-center gap-1 normal-case tracking-normal">
        <Clock size={13} aria-hidden="true" />
        {readingMinutes(blog)} min read
      </span>
    </p>
  );
}

export default function BlogsPage() {
  const blogs = getBlogs();
  const [featured, ...rest] = blogs;

  return (
    <>
      <section className="hero-wash border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-teal uppercase shadow-sm">
            Journal
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.12] tracking-tight text-ink">
            Skin and hair articles
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Practical notes from AB Skin Clinic on acne, pigment, lasers, hair fall, and everyday care in Hyderabad. These articles explain common concerns. They do not replace a consultation.
          </p>
          <p className="mt-6 text-sm font-semibold text-teal-dark">{blogs.length} articles</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {featured && (
          <article className="lift overflow-hidden rounded-[2rem] border border-line bg-white shadow-sm lg:grid lg:grid-cols-[1.15fr_0.85fr]">
            <Link href={`/blogs/${featured.slug}`} className="block bg-foam">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto lg:min-h-[22rem]"
              />
            </Link>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">Latest</p>
              <Meta blog={featured} />
              <h2 className="mt-3 text-[clamp(1.5rem,2.4vw,2.15rem)] leading-tight">
                <Link href={`/blogs/${featured.slug}`} className="hover:text-teal-dark">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">{featured.excerpt}</p>
              <Link
                href={`/blogs/${featured.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-dark"
              >
                Read article
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((blog) => (
              <article key={blog.slug} className="group lift flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-sm">
                <Link href={`/blogs/${blog.slug}`} className="block overflow-hidden bg-foam">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={blog.image}
                    alt={blog.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <Meta blog={blog} />
                  <h2 className="mt-2 text-xl leading-snug">
                    <Link href={`/blogs/${blog.slug}`} className="hover:text-teal-dark">
                      {blog.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-muted">{blog.excerpt}</p>
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark"
                  >
                    Read article
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      <CTASection
        title="Questions after reading?"
        text="These notes are general education. A consultation is the right place to match care to your skin or hair."
      />
    </>
  );
}
