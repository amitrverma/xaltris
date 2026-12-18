"""Check local production HTML and images without contacting sharing services."""
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import struct
import sys
from urllib.parse import urlsplit
from http.client import HTTPConnection
import xml.etree.ElementTree as ET

SITE = "https://xaltris.com"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 3176


def fetch(path, expected=200):
    conn = HTTPConnection("127.0.0.1", PORT, timeout=60)
    try:
        conn.request("GET", path, headers={"User-Agent": "Twitterbot/1.0"})
        response = conn.getresponse()
        body = response.read()
        assert response.status == expected, (path, response.status)
        return body, response.getheader("Content-Type", "")
    finally:
        conn.close()


class Page(HTMLParser):
    def __init__(self, body):
        super().__init__()
        self.tags = {}
        self.schema = []
        self.capture = None
        self.feed(body.decode())

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            key = a.get("property", a.get("name", ""))
            if key.startswith(("og:", "twitter:")) or key == "description":
                self.add(key, a.get("content"))
        if tag == "link" and a.get("rel") == "canonical":
            self.add("canonical", a["href"])
        if tag == "title" or (tag == "script" and a.get("type") == "application/ld+json"):
            self.capture = tag

    def handle_data(self, data):
        if self.capture == "title":
            self.add("title", data)
        if self.capture == "script":
            self.schema.append(json.loads(data))

    def handle_endtag(self, tag):
        if self.capture == tag:
            self.capture = None

    def add(self, key, value):
        assert value and key not in self.tags, (key, value)
        self.tags[key] = value


assert "Sitemap: " + SITE + "/sitemap.xml" in fetch("/robots.txt")[0].decode()
urls = [node.text for node in ET.fromstring(fetch("/sitemap.xml")[0]).findall(".//{*}loc")]
paths = {urlsplit(url).path or "/" for url in urls}
assert len(paths) == len(urls) and all(url.startswith(SITE + "/") for url in urls)
root = Path(__file__).resolve().parents[1] / "src"
expected = {"/", "/portfolio", "/about", "/contact", "/profile", "/blog", "/for-good",
            "/vibe-to-viable", "/fractional-cto"}
expected.update("/blog/" + f.stem for f in (root / "content/blog").glob("*.mdx"))
expected.update("/case-studies/" + slug for slug in re.findall(
    r"""^\s+id: ["']([\w-]+)["']""", (root / "lib/products.ts").read_text(encoding="utf8"), re.M))
assert paths == expected, paths ^ expected
seen = set()
for path in sorted(paths | {"/terms", "/privacy"}):
    body = fetch(path)[0]
    page = Page(body)
    if path == "/":
        faq, = [obj for obj in page.schema if obj.get("@type") == "FAQPage"]
        questions = faq["mainEntity"]
        assert len(questions) == 10
        assert questions[0]["name"] == "How can one person realistically handle everything?"
        assert "by separate agreement for software I build" in questions[8]["acceptedAnswer"]["text"]
        for href in ["/fractional-cto", "/for-good", "/profile", "/#engineering-engine"]:
            assert ('href="' + href + '"').encode() in body or (href == "/#engineering-engine" and b'href="#engineering-engine"' in body)
    if path in ["/profile", "/portfolio", "/case-studies/stocai"]:
        assert b"built and maintain" in body, path
    if path == "/profile":
        assert b"For software I build" in body
        assert body.index(b"/case-studies/veltrix") < body.index(b"/case-studies/catalyser") < body.index(b"/case-studies/panoptic")
    t = page.tags
    canonical = SITE + path
    assert t["canonical"].rstrip("/") == t["og:url"].rstrip("/") == canonical.rstrip("/"), path
    assert t["og:site_name"] == "Xaltris" and t["twitter:card"] == "summary_large_image", path
    for key in ["title", "description", "image", "image:alt"]:
        assert t["og:" + key] == t["twitter:" + key], (path, key)
    assert (t["og:image:width"], t["og:image:height"], t["og:image:type"]) == ("1200", "630", "image/png")
    image = t["og:image"]
    assert image.startswith(SITE + "/cards/") and image.endswith(".png"), image
    png, mime = fetch(image[len(SITE):])
    assert mime.startswith("image/png") and png.startswith(b"\x89PNG\r\n\x1a\n"), path
    assert struct.unpack(">II", png[16:24]) == (1200, 630), path
    for key, value in [("title", t["title"]), ("description", t["description"]),
                       ("image", image), ("pixels", hashlib.sha256(png).digest())]:
        assert (key, value) not in seen, (path, key, value)
        seen.add((key, value))
    if path.startswith(("/blog/", "/case-studies/")):
        kind = "BlogPosting" if path.startswith("/blog/") else "CreativeWork"
        assert any(obj.get("@type") == kind and obj["url"] == canonical and obj["image"] == image
                   for obj in page.schema), path

for legacy in ["/how-i-help", "/solutions", "/product-build"]:
    conn = HTTPConnection("127.0.0.1", PORT, timeout=60)
    conn.request("GET", legacy)
    response = conn.getresponse()
    assert response.status == 308 and response.getheader("Location") == "/#engineering-engine", legacy
    conn.close()
fetch("/cards/how-i-help.png", 404)
fetch("/cards/not-a-page.png", 404)
assert fetch("/social-card?title=untrusted")[0] == fetch("/cards/home.png")[0]
print(f"Verified {len(paths)} sitemap URLs and {len(paths)+2} unique page previews.")
