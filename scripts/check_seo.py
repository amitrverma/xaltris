"""Check local production HTML and images without contacting sharing services."""
import hashlib
from html.parser import HTMLParser
from pathlib import Path
import json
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
essays = Path(__file__).resolve().parents[1] / "src/content/blog"
expected = {"/", "/portfolio", "/about", "/blog", "/ai-oi", "/contact", "/fractional-cto", "/vibe-to-viable", "/for-good"}
expected.update("/blog/" + file.stem for file in essays.glob("*.mdx"))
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
        for href in ["/portfolio#startup-ai-work", "/portfolio", "/about#working", "/for-good", "#engineering-engine"]:
            assert ('href="' + href + '"').encode() in body, href
    if path == "/portfolio":
        assert b"built and maintain" in body
    if path.startswith("/blog/"):
        assert b'name="robots" content="noindex' not in body, path
        assert any(obj.get("@type") == "BlogPosting" and obj["url"] == SITE + path
                   and obj["image"] == page.tags["og:image"] for obj in page.schema), path
    t = page.tags
    canonical = SITE + path
    assert t["canonical"].rstrip("/") == t["og:url"].rstrip("/") == canonical.rstrip("/"), path
    assert t["og:site_name"] == "Xaltris" and t["twitter:card"] == "summary_large_image", path
    for key in ["title", "description", "image", "image:alt"]:
        assert t["og:" + key] == t["twitter:" + key], (path, key)
    assert (t["og:image:width"], t["og:image:height"], t["og:image:type"]) == ("1200", "630", "image/png")
    image = t["og:image"]
    assert image.startswith(SITE + "/cards/v2-") and image.endswith(".png"), image
    png, mime = fetch(image[len(SITE):])
    assert fetch(image[len(SITE):].replace('/cards/v2-', '/cards/', 1))[0] == png, path
    assert mime.startswith("image/png") and png.startswith(b"\x89PNG\r\n\x1a\n"), path
    assert struct.unpack(">II", png[16:24]) == (1200, 630), path
    for key, value in [("title", t["title"]), ("description", t["description"]),
                       ("image", image), ("pixels", hashlib.sha256(png).digest())]:
        assert (key, value) not in seen, (path, key, value)
        seen.add((key, value))


for legacy in ["/how-i-help", "/solutions", "/product-build"]:
    conn = HTTPConnection("127.0.0.1", PORT, timeout=60)
    conn.request("GET", legacy)
    response = conn.getresponse()
    assert response.status == 308 and response.getheader("Location") == "/#engineering-engine", legacy
    conn.close()
fetch("/cards/how-i-help.png", 404)
fetch("/cards/case-studies-veltrix.png", 404)
fetch("/cards/not-a-page.png", 404)
fetch("/cards/v2-not-a-page.png", 404)
fetch("/cards/v2-profile.png", 404)
assert fetch("/social-card?title=untrusted")[0] == fetch("/cards/home.png")[0]
print(f"Verified {len(paths)} sitemap URLs and {len(paths)+2} unique page previews.")
