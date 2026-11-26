import fs from "fs";
import path from "path";

const roots = ["content", "app", "components", "data", "lib"];
const missing = [];
function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (/\.(md|tsx|ts)$/.test(entry.name)) acc.push(full);
  }
  return acc;
}
for (const root of roots) {
  for (const file of walk(root)) {
    const text = fs.readFileSync(file, "utf8");
    const refs = text.match(/\/images\/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp)/g) || [];
    for (const ref of refs) {
      const abs = path.join("public", ref);
      if (!fs.existsSync(abs)) missing.push(`${ref} in ${file}`);
    }
  }
}
console.log(missing.length ? missing.join("\n") : "all referenced images exist");
