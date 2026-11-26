import fs from "fs";
import path from "path";

const requiredServices = [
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
];

function words(file) {
  const raw = fs.readFileSync(file, "utf8");
  const body = raw.replace(/^---[\s\S]*?---/, "");
  return body.trim().split(/\s+/).filter(Boolean).length;
}

const dir = path.join(process.cwd(), "content/services");
const present = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")) : [];
for (const slug of requiredServices) {
  const file = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(file)) console.log("MISSING", slug);
  else {
    const count = words(file);
    const flag = count < 1500 || count > 1800 ? "OUT" : "OK";
    console.log(flag, count, slug);
  }
}
console.log("service files", present.length);
const blogs = path.join(process.cwd(), "content/blogs");
const blogFiles = fs.existsSync(blogs) ? fs.readdirSync(blogs).filter((f) => f.endsWith(".md")) : [];
console.log("blog files", blogFiles.length);
for (const file of blogFiles) {
  const count = words(path.join(blogs, file));
  if (count < 700) console.log("SHORT BLOG", count, file);
}
