import fs from "fs";
import path from "path";

const dir = path.join(process.cwd(), "content/services");
const target = 1680;

function count(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

for (const file of fs.readdirSync(dir).filter((name) => name.endsWith(".md"))) {
  const full = path.join(dir, file);
  const raw = fs.readFileSync(full, "utf8");
  const match = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
  if (!match) continue;
  const front = match[0];
  let body = raw.slice(front.length).trim();
  if (count(body) <= 1800) {
    console.log("keep", count(body), file);
    continue;
  }
  const sections = body.split(/\n(?=## )/);
  const parsed = sections.map((section) => {
    const lines = section.split("\n");
    const heading = lines[0];
    const rest = lines.slice(1).join("\n").trim();
    const blocks = rest ? rest.split(/\n{2,}/) : [];
    return { heading, blocks, faq: heading.toLowerCase().includes("frequently asked") };
  });

  const total = () => count(parsed.map((section) => [section.heading, ...section.blocks].join("\n\n")).join("\n\n"));

  let guard = 0;
  while (total() > 1780 && guard < 200) {
    guard += 1;
    let best = null;
    parsed.forEach((section, sectionIndex) => {
      if (section.faq) return;
      section.blocks.forEach((block, blockIndex) => {
        if (blockIndex === 0) return;
        if (block.startsWith("- ") || block.startsWith("### ")) return;
        const words = count(block);
        if (!best || words > best.words) best = { sectionIndex, blockIndex, words };
      });
    });
    if (!best) {
      let sentenceTarget = null;
      parsed.forEach((section, sectionIndex) => {
        if (section.faq) return;
        section.blocks.forEach((block, blockIndex) => {
          const sentences = block.split(/(?<=[.?!])\s+/);
          if (sentences.length < 2) return;
          if (!sentenceTarget || block.length > sentenceTarget.length) {
            sentenceTarget = { sectionIndex, blockIndex, length: block.length };
          }
        });
      });
      if (!sentenceTarget) break;
      const block = parsed[sentenceTarget.sectionIndex].blocks[sentenceTarget.blockIndex];
      const sentences = block.split(/(?<=[.?!])\s+/);
      sentences.pop();
      parsed[sentenceTarget.sectionIndex].blocks[sentenceTarget.blockIndex] = sentences.join(" ");
      continue;
    }
    parsed[best.sectionIndex].blocks.splice(best.blockIndex, 1);
  }

  body = parsed
    .map((section) => [section.heading, ...section.blocks].filter(Boolean).join("\n\n"))
    .join("\n\n");
  fs.writeFileSync(full, `${front}${body}\n`);
  console.log("trimmed", total(), file);
}
