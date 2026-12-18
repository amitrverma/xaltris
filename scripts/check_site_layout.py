"""Check DS01 through DS04 on the local site's public pages. Requires Python Playwright."""

import json
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import sync_playwright


ROOT = 'http://127.0.0.1:3176'
WIDTHS = (1440, 1024, 768, 375, 320)

AUDIT = r"""() => {
  const main = document.querySelector('main')
  const label = '.studio-label, .type-kicker, .eyebrow'
  const allowed = ['rgb(255, 255, 255)', 'rgb(247, 242, 234)', 'rgba(0, 0, 0, 0)']
  const green = ['rgb(63, 103, 89)', 'rgb(99, 132, 117)']
  const issues = []
  for (const el of main.querySelectorAll(label + ', h1, h2')) {
    if (!el.getClientRects().length) continue
    const align = getComputedStyle(el).textAlign
    const hero = el.matches('.home-hero h1')
    if (hero ? align !== 'center' : !['left', 'start'].includes(align))
      issues.push('alignment: ' + el.innerText.slice(0, 45))
  }
  const eyebrow = main.querySelector('.home-hero .studio-label')
  if (eyebrow && Math.abs(eyebrow.getBoundingClientRect().left -
      main.querySelector('#why-xaltris .studio-label').getBoundingClientRect().left) > 1)
    issues.push('homepage eyebrow margin')
  for (const link of main.querySelectorAll('a')) {
    if (/^How I work\b/i.test(link.textContent.trim()) &&
        (link.pathname !== '/' || link.hash !== '#engineering-engine'))
      issues.push('wrong How I work destination')
  }
  if (location.pathname.startsWith('/case-studies/')) {
    const artwork = [...main.querySelectorAll('figure use')]
    if (!main.querySelector('figure[aria-labelledby="workflow-title"] svg') ||
        artwork.some(el => !el.getBBox().width) ||
        (location.pathname.endsWith('/veltrix') && artwork.length !== 5))
      issues.push('missing case study artwork')
    if (!main.querySelector('details summary') || !main.querySelector('details section#section-1'))
      issues.push('missing full case study')
    if (!main.querySelector('a[href="/#engineering-engine"]'))
      issues.push('missing Engineering Engine link')
  }
  if (location.pathname === '/portfolio') {
    const groups = ['#startup-ai-work', '#catalyser', '#panoptic', '#featured-foundation']
    const links = [...main.querySelectorAll('nav[aria-label="Project groups"] a')].map(a => a.hash)
    const sections = [...main.querySelectorAll([...groups, '#clients-heading'].join(','))]
    const order = sections.map(el => '#' + el.id)
    if (links.join() !== groups.join() ||
        order.join() !== [groups[0], '#clients-heading', ...groups.slice(1)].join())
      issues.push('portfolio must lead with client work and testimonials')
    if (main.querySelectorAll('#startup-ai-work a[href^="/case-studies/"]').length !== 6)
      issues.push('expected six direct client case studies')
  }
  const top = node => node.getBoundingClientRect().top
  const visible = node => node.getClientRects().length && node.checkVisibility({visibilityProperty:true})
  for (const node of [main, ...main.querySelectorAll('*')]) {
    if (!visible(node)) continue
    const style = getComputedStyle(node)
    if (node.matches('h1') && style.color !== 'rgb(63, 103, 89)')
      issues.push('heading colour ' + style.color)
    const surface = node.matches('main, section, header, footer')
    if (green.includes(style.backgroundColor) ||
        (surface && (!allowed.includes(style.backgroundColor) || style.backgroundImage !== 'none')))
      issues.push('background ' + node.tagName + ' ' + node.className)
    // Screen-reader descriptions intentionally clip their text to a 1px box.
    if (!node.matches('.sr-only') && node.matches('main, h1, h2, h3, p, li, form, button, a') &&
        node.clientWidth && node.scrollWidth > node.clientWidth + 2)
      issues.push('overflow ' + node.tagName + ' ' + node.innerText.slice(0, 24))
    if (!node.matches(label)) continue
    const section = node.closest('section, header')
    if (!section || [...section.querySelectorAll(label)].find(visible) !== node) continue
    const before = [...section.querySelectorAll('p,h1,h2,h3,form,li,img,article,a,svg,button')]
      .find(el => visible(el) && !el.contains(node) && top(el) < top(node) - 1)
    if (before) issues.push('above ' + node.innerText + ' ' + before.tagName)
  }
  return issues
}"""


def check():
    failures = []
    sources = Path(__file__).resolve().parents[1] / 'src/content/case-studies'
    studies = {'/case-studies/' + file.stem: json.loads(file.read_text(encoding='utf8'))
               for file in sources.glob('*.json')}
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page()
        page.route('**/*', lambda route: route.continue_()
                   if route.request.url.startswith(ROOT + '/') and '/ingest' not in route.request.url
                   else route.abort())
        sitemap = page.request.get(ROOT + '/sitemap.xml', max_redirects=0)
        paths = {urlsplit(loc.text).path or '/' for loc in
                 ElementTree.fromstring(sitemap.body()).findall('.//{*}loc')}
        if not {'/', '/portfolio', '/about', '/blog', '/profile', '/contact'} <= paths:
            raise ValueError('Missing core routes in the local sitemap')
        paths.update(['/privacy', '/terms'])
        if not studies or not studies.keys() <= paths:
            raise ValueError('Missing case studies in the local sitemap')
        for path in sorted(paths):
            response = page.goto(ROOT + path, wait_until='domcontentloaded')
            if not response or response.status != 200:
                failures.append((path, 'HTTP failure'))
                continue
            page.wait_for_selector('main')
            page.evaluate('document.fonts.ready')
            if path in studies:
                expected = [[f'section-{i}', section['heading']]
                            for i, section in enumerate(studies[path]['sections'], start=1)]
                actual = page.locator('main details section').evaluate_all(
                    "els => els.map(el => [el.id, el.querySelector('h2')?.textContent])")
                if actual != expected:
                    failures.append((path, 'full study headings or fragment IDs differ from source'))
            for width in WIDTHS:
                page.set_viewport_size({'width': width, 'height': 900})
                page.evaluate('new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))')
                issues = page.evaluate(AUDIT)
                if path in studies and page.locator('main details summary').count():
                    toggle = page.locator('main details summary').first
                    toggle.press('Enter')
                    if not page.locator('main details[open]').count():
                        issues.append('full case study did not open')
                    else:
                        issues.extend(page.evaluate(AUDIT))
                        toggle.press('Space')
                if issues:
                    failures.append((path, width, issues))
        browser.close()
    print(f'{len(paths)} pages at {len(WIDTHS)} widths, {len(failures)} failures')
    for failure in failures:
        print(failure)
    return int(bool(failures))


if __name__ == '__main__':
    raise SystemExit(check())
