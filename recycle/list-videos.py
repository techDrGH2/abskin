import re
import urllib.request

req = urllib.request.Request(
    "https://abskinclinics.com/gallery-simple.html",
    headers={"User-Agent": "Mozilla/5.0"},
)
html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
start = html.lower().find("video-grid")
chunk = html[start:]
blocks = re.findall(
    r"embed/([A-Za-z0-9_-]{11})[\s\S]{0,200}?title=\"([^\"]*)\"",
    chunk,
)
out = "\n".join(f"{vid}\t{title}" for vid, title in blocks)
open(r"C:\Users\kanik\AppData\Local\Temp\vids.txt", "w", encoding="utf-8").write(out)
print(len(blocks))
