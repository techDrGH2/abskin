import fs from "fs";
import path from "path";

const blogs = path.join(process.cwd(), "content/blogs");
for (const file of fs.readdirSync(blogs)) {
  if (!file.endsWith(".md")) continue;
  const full = path.join(blogs, file);
  const raw = fs.readFileSync(full, "utf8");
  const next = raw.replace(/^(image:\s+\S+)\.png\s*$/m, "$1.webp");
  if (next !== raw) fs.writeFileSync(full, next);
}

function words(file) {
  const raw = fs.readFileSync(file, "utf8");
  const body = raw.replace(/^---[\s\S]*?---/, "");
  return body.trim().split(/\s+/).filter(Boolean).length;
}

for (const file of fs.readdirSync(blogs).filter((name) => name.endsWith(".md"))) {
  const count = words(path.join(blogs, file));
  if (count < 700) console.log("short", count, file);
}
console.log("blogs", fs.readdirSync(blogs).filter((name) => name.endsWith(".md")).length);
