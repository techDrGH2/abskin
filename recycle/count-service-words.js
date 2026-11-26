const fs = require("fs");
const path = require("path");
const dir = "content/services";
const files = [
  "freckle-removal",
  "tattoo-removal",
  "mole-removal",
  "wart-removal",
  "prp-for-hair",
  "gfc-for-hair",
];
const h2s = [
  "Overview",
  "Concerns this visit may address",
  "Who may benefit from an evaluation",
  "Possible contributing factors",
  "How a dermatologist evaluates the concern",
  "Treatment approaches that may be discussed",
  "How the treatment works",
  "What happens during a consultation or procedure",
  "Preparation guidance",
  "Aftercare and recovery",
  "Risks, limitations, and realistic expectations",
  "What influences suitability and results",
  "Why professional dermatology guidance matters",
  "Why consider AB Skin Clinic",
  "Frequently asked questions",
];
const allowed = new Set([
  "acne-scar-treatment",
  "anti-aging-treatment",
  "botox-and-fillers",
  "carbon-laser-peel",
  "chemical-peels",
  "freckle-removal",
  "gfc-for-hair",
  "laser-hair-reduction",
  "laser-toning",
  "mole-removal",
  "open-pores-treatment",
  "pigmentation-reduction-laser",
  "prp-for-hair",
  "skin-lightening-laser",
  "stretch-marks-treatment",
  "tattoo-removal",
  "wart-removal",
]);

for (const slug of files) {
  const raw = fs.readFileSync(path.join(dir, slug + ".md"), "utf8");
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n/);
  const fm = fmMatch[1];
  const body = raw.slice(fmMatch[0].length);
  const words = body.trim().split(/\s+/).filter(Boolean);
  const get = (k) => {
    const m = fm.match(new RegExp("^" + k + ":\\s*(.*)$", "m"));
    return m ? m[1].trim() : "";
  };
  const card = get("card");
  const intro = get("intro");
  const seo = get("seoDescription");
  const foundH2 = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  const h2ok = JSON.stringify(foundH2) === JSON.stringify(h2s);
  const faqs = [...body.matchAll(/### (.+)\n\n([\s\S]*?)(?=\n### |$)/g)];
  const faqCounts = faqs.map((m) => ({
    q: m[1],
    n: m[2].trim().split(/\s+/).filter(Boolean).length,
  }));
  const links = [...body.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]);
  const related = get("related")
    .split("|")
    .map((s) => s.trim());
  const badRel = related.filter((r) => !allowed.has(r));
  console.log("---", slug);
  console.log("words", words.length);
  console.log("card", card.length, "intro", intro.length, "seo", seo.length);
  console.log("seo", seo);
  console.log("cardText", card);
  console.log("h2ok", h2ok);
  console.log("faqs", JSON.stringify(faqCounts));
  console.log("links", links.length, links.join(", "));
  console.log("badRel", badRel.join(","));
  console.log("cat", get("category"), "|", get("categoryLabel"));
  const parts = body.split(/^## /m).slice(1);
  for (const part of parts) {
    const [title, ...rest] = part.split("\n");
    const text = rest.join("\n").trim();
    if (title.startsWith("Frequently")) continue;
    const n = text.split(/\s+/).filter(Boolean).length;
    console.log(" ", n, title);
  }
}
