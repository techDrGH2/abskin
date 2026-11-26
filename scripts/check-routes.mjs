const urls = ["/doctor", "/services/acne-scar-treatment", "/sitemap.xml"];
for (const url of urls) {
  const text = await (await fetch("http://localhost:3001" + url)).text();
  const title = (text.match(/<title>([^<]+)/) || [])[1] || "";
  const canon = (text.match(/rel="canonical" href="([^"]+)/) || [])[1] || "";
  const locs = (text.match(/<loc>/g) || []).length;
  console.log(url, title, canon, locs ? `locs ${locs}` : "");
}
