const t = await (await fetch("http://localhost:3000/doctor")).text();
const tags = [...t.matchAll(/<(meta|link) [^>]*(?:canonical|description|og:|twitter:)[^>]*>|<title>[\s\S]*?<\/title>/gi)].map((m) => m[0]);
console.log("len", t.length);
console.log(tags.join("\n") || "none");
const i = t.indexOf("canonical");
console.log("canonical idx", i);
if (i > 0) console.log(t.slice(Math.max(0, i - 200), i + 400));
