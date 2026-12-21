"""Render the Fractional CTO PDF from its local print template."""

from argparse import ArgumentParser
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DESTINATION = ROOT / 'public/profile-assets'


def render_fractional_cto(page):
    source = Path(__file__).with_name('company-profile.html')
    page.route('**/*', lambda route: route.continue_() if route.request.url.startswith('file:') else route.abort())
    page.goto(source.as_uri())
    page.evaluate('document.fonts.ready')
    page.pdf(path=DESTINATION / 'xaltris-fractional-cto-service.pdf', print_background=True,
             prefer_css_page_size=True, tagged=True)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--fractional-cto', action='store_true', required=True, help='Render the Fractional CTO PDF')
    parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport={'width': 794, 'height': 1123})
        page.emulate_media(media='print')
        render_fractional_cto(page)
        browser.close()


if __name__ == '__main__':
    main()
