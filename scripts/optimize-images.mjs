import fs from "fs";
import path from "path";
import sharp from "sharp";

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

const root = path.join(process.cwd(), "public/images");
const files = walk(root).filter((file) => /\.(png|jpe?g)$/i.test(file) && !file.includes(`${path.sep}logo${path.sep}`));

for (const file of files) {
  const stat = fs.statSync(file);
  if (stat.size < 180_000) continue;
  const webp = file.replace(/\.(png|jpe?g)$/i, ".webp");
  await sharp(file)
    .rotate()
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(webp);
  const next = fs.statSync(webp).size;
  console.log(path.relative(process.cwd(), file), stat.size, "->", next);
}
