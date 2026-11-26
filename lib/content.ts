import fs from "fs";
import path from "path";

export type Category = "skin" | "hair" | "laser";

export type Block =
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type Section = { heading: string; blocks: Block[] };

export type Faq = { question: string; answer: string };

export type ServiceDoc = {
  slug: string;
  title: string;
  h1: string;
  category: Category;
  categoryLabel: string;
  card: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  concerns: string[];
  related: string[];
  blogs: string[];
  sections: Section[];
  faqs: Faq[];
};

export type BlogDoc = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  service: string;
  sections: Section[];
};

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error("Missing frontmatter");
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    let value = line.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[line.slice(0, idx).trim()] = value;
  }
  return { data, body: match[2].trim() };
}

function blocksFrom(text: string): Block[] {
  const blocks: Block[] = [];
  const lines = text.split(/\r?\n/);
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushP = () => {
    if (paragraph.length) {
      blocks.push({ type: "p", text: paragraph.join(" ").trim() });
      paragraph = [];
    }
  };
  const flushL = () => {
    if (list.length) {
      blocks.push({ type: "ul", items: list });
      list = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushP();
      flushL();
      continue;
    }
    if (trimmed.startsWith("### ")) {
      flushP();
      flushL();
      blocks.push({ type: "h3", text: trimmed.slice(4).trim() });
      continue;
    }
    if (trimmed.startsWith("- ")) {
      flushP();
      list.push(trimmed.slice(2).trim());
      continue;
    }
    flushL();
    paragraph.push(trimmed);
  }
  flushP();
  flushL();
  return blocks;
}

function splitSections(body: string): Section[] {
  const parts = body.split(/\r?\n(?=## )/);
  return parts
    .map((part) => {
      const lines = part.trim().split(/\r?\n/);
      const heading = lines[0].replace(/^##\s+/, "").trim();
      return { heading, blocks: blocksFrom(lines.slice(1).join("\n")) };
    })
    .filter((section) => section.heading);
}

function list(value = "") {
  return value
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
}

function readDir(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => fs.readFileSync(path.join(dir, file), "utf8"));
}

export function getServices(): ServiceDoc[] {
  return readDir(path.join(process.cwd(), "content/services"))
    .map((raw) => {
      const { data, body } = parseFrontmatter(raw);
      const sections = splitSections(body);
      const faqSection = sections.find((section) =>
        section.heading.toLowerCase().startsWith("frequently asked"),
      );
      const faqs: Faq[] = [];
      if (faqSection) {
        let question = "";
        let answer: string[] = [];
        const push = () => {
          if (question && answer.length) {
            faqs.push({ question, answer: answer.join("\n\n") });
          }
        };
        for (const block of faqSection.blocks) {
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
      }
      return {
        slug: data.slug,
        title: data.title,
        h1: data.h1,
        category: data.category as Category,
        categoryLabel: data.categoryLabel,
        card: data.card,
        intro: data.intro,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        image: data.image,
        imageAlt: data.imageAlt,
        concerns: list(data.concerns),
        related: list(data.related),
        blogs: list(data.blogs),
        sections: sections.filter((section) => section !== faqSection),
        faqs,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getService(slug: string) {
  return getServices().find((service) => service.slug === slug);
}

export function getBlogs(): BlogDoc[] {
  return readDir(path.join(process.cwd(), "content/blogs"))
    .map((raw) => {
      const { data, body } = parseFrontmatter(raw);
      return {
        slug: data.slug,
        title: data.title,
        date: data.date,
        excerpt: data.excerpt,
        seoTitle: data.seoTitle || data.title,
        seoDescription: data.seoDescription || data.excerpt,
        image: data.image,
        imageAlt: data.imageAlt,
        service: data.service || "",
        sections: splitSections(body),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlog(slug: string) {
  return getBlogs().find((blog) => blog.slug === slug);
}

export function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
