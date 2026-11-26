import fs from "fs";
import path from "path";

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

const root = path.join(process.cwd(), "public/images");
const recycle = path.join(process.cwd(), "recycle/original-images");
for (const file of walk(root)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  if (file.includes(`${path.sep}logo${path.sep}`)) continue;
  const webp = file.replace(/\.(png|jpe?g)$/i, ".webp");
  if (!fs.existsSync(webp)) continue;
  const rel = path.relative(root, file);
  const dest = path.join(recycle, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.renameSync(file, dest);
  console.log("moved", rel);
}
