"""Render the public profile PDF from a running local site."""

from argparse import ArgumentParser
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DESTINATION = ROOT / 'public/profile-assets'


def render_profile(page, port):
    local_site = f'http://127.0.0.1:{port}'
    page.route('**/*', lambda route: route.continue_()
               if route.request.method == 'GET' and route.request.url.startswith(local_site + '/')
               and not route.request.url.startswith(local_site + '/ingest')
               else route.abort())
    response = page.goto(local_site + '/profile')
    if response.status != 200 or page.url != local_site + '/profile':
        raise RuntimeError('Start the local site with the standalone Profile page before rendering.')
    page.locator('main #profile-work-title').wait_for()
    page.evaluate('document.fonts.ready')
    page.locator('main img').evaluate_all('images => Promise.all(images.map(img => img.decode()))')
    page.evaluate('''() => {
      const canonical = document.querySelector('link[rel="canonical"]').href
      for (const link of document.querySelectorAll('main a[href^="/"]')) {
        link.href = new URL(link.getAttribute('href'), canonical)
      }
    }''')
    page.pdf(path=DESTINATION / 'xaltris-profile.pdf', print_background=True,
             prefer_css_page_size=True, tagged=True)


def render_fractional_cto(page):
    source = Path(__file__).with_name('company-profile.html')
    page.route('**/*', lambda route: route.continue_() if route.request.url.startswith('file:') else route.abort())
    page.goto(source.as_uri())
    page.locator('body > section:not(.cto)').evaluate_all('sections => sections.forEach(section => section.remove())')
    page.evaluate("document.title = 'Xaltris Technologies | Fractional CTO'")
    page.evaluate('document.fonts.ready')
    page.pdf(path=DESTINATION / 'xaltris-fractional-cto-service.pdf', print_background=True,
             prefer_css_page_size=True, tagged=True)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=3176, help='Local website port')
    parser.add_argument('--fractional-cto', action='store_true', help='Render the separate Fractional CTO PDF instead')
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport={'width': 794, 'height': 1123})
        page.emulate_media(media='print')
        if args.fractional_cto:
            render_fractional_cto(page)
        else:
            render_profile(page, args.port)
        browser.close()


if __name__ == '__main__':
    main()
