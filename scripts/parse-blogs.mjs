import fs from "fs";
const h = fs.readFileSync(process.env.TEMP + "/abskin-blogs.html", "utf8");
const parts = h.split('<article class="blog-card">').slice(1);
for (const p of parts) {
  const href = (p.match(/href="([^"]+)"/) || [])[1] || "";
  const title = ((p.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || "")
    .replace(/\s+/g, " ")
    .trim();
  const date = ((p.match(/fa-calendar-alt[\s\S]*?<\/i>\s*([^<]+)/) || [])[1] || "").trim();
  console.log(JSON.stringify({ href: href.replace(/\s/g, ""), title, date }));
}
