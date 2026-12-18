"""Build and check the two public PDFs using local assets and Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
dest = root / 'public/profile-assets'
sprite = (root / 'public/illustrations/veltrix.svg').read_text(encoding='utf8')
source = Path(__file__).with_name('company-profile.html')
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page()
    page.route('**/*', lambda route: route.continue_() if route.request.url.startswith('file:') else route.abort())
    page.emulate_media(media='print')
    page.goto(source.as_uri())
    page.evaluate("""svg => {
      const holder = document.createElement('div')
      holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'
      holder.innerHTML = svg
      document.body.prepend(holder)
    }""", sprite)
    page.evaluate('document.fonts.ready')
    page.evaluate('Promise.all([...document.images].map(img => img.decode()))')
    assert page.evaluate("[...document.querySelectorAll('.scene use')].every(el => el.getBBox().width > 0)")
    for i, section in enumerate(page.locator('section').all(), 1):
        gap = section.evaluate("""s => {
          const footer = s.querySelector('footer')
          return Math.round(s.getBoundingClientRect().bottom - footer.getBoundingClientRect().bottom)
        }""")
        print(f'Page {i} bottom margin {gap}px')
        if gap < 40:
            raise ValueError(f'Content exceeds the safe area on page {i}')
    for name, pages, title in [('xaltris-profile', '1-4', 'Company profile'),
                               ('xaltris-fractional-cto-service', '5', 'Fractional CTO')]:
        page.evaluate("title => document.title = 'Xaltris Technologies | ' + title", title)
        page.pdf(path=dest / (name + '.pdf'), page_ranges=pages, print_background=True,
                 prefer_css_page_size=True, tagged=True)
    browser.close()
