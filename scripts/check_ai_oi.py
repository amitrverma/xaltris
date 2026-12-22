"""Exercise the local AI & OI journey without submitting an enquiry."""
import sys
from playwright.sync_api import sync_playwright, expect

ROOT = 'http://127.0.0.1:' + (sys.argv[1] if len(sys.argv) > 1 else '3176')
NAMES = ['Business', 'Product', 'UX', 'Architecture', 'Data', 'Integration',
         'Security', 'Quality', 'Operations', 'Commercial']


def check(page, touch):
    def activate(control):
        if touch:
            control.tap()
        else:
            control.press('Enter')

    page.goto(ROOT, wait_until='domcontentloaded', timeout=60000)
    expect(page.locator('#engineering-engine details, #why-xaltris details')).to_have_count(0)
    activate(page.locator('#original-intelligence'))
    expect(page).to_have_url(ROOT + '/ai-oi')
    expect(page.locator('main h1')).to_contain_text('Powered by AI.')
    assert page.locator('main section[id]').evaluate_all('nodes => nodes.map(n => n.id)') == [
        'hero', 'oi', 'ftr', 'engine']
    expect(page.locator('main')).not_to_contain_text('The economics of one')
    expect(page.locator('#engine + section a[href="/contact"]')).to_be_visible()
    oi = page.locator('#oi')
    expect(oi.locator('dt svg')).to_have_count(10)
    expect(page.locator('#engine figure img[src*="amit-verma"]')).to_be_visible()
    expect(page.locator('#ftr figure ol li')).to_have_text([
        'Design and build', 'Discover an avoidable omission', 'Revisit design and code',
        'Design and build', 'Learn through testing and use', 'Refine and extend software'])
    for name in NAMES:
        choice = oi.get_by_role('button', name=name, exact=True)
        activate(choice)
        expect(choice).to_have_attribute('aria-pressed', 'true')
        expect(oi.locator('[data-related=true]')).to_have_count(2)
        expect(oi.locator('[aria-live] p')).to_have_count(1)
        expect(page.locator('#' + choice.get_attribute('aria-controls') + ' p')).to_be_visible()

    page.goto(ROOT, wait_until='domcontentloaded', timeout=60000)
    activate(page.locator('#first-time-right'))
    expect(page).to_have_url(ROOT + '/ai-oi#ftr')
    page.wait_for_function("""() => {
        const y = document.querySelector('#ftr').getBoundingClientRect().top
        return y >= 0 && y < 150
    }""")
    expect(page.locator('#ftr table, #ftr button, #engine button')).to_have_count(0)
    expect(page.locator('#ftr')).not_to_contain_text('One requirement. Same AI capability.')
    expect(page.locator('#engine')).not_to_contain_text('Order cancellation')
    expect(page.locator('#engine')).not_to_contain_text('Next learning step')
    expect(page.get_by_text('Allow customers to cancel their orders.', exact=True)).to_have_count(1)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    activate(page.locator('main a[href="/contact"]'))
    expect(page).to_have_url(ROOT + '/contact')


with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    for width in [375, 1440]:
        mobile = width < 768
        tab = browser.new_page(viewport={'width': width, 'height': 850}, has_touch=mobile,
                               reduced_motion='reduce' if mobile else 'no-preference')
        check(tab, mobile)
        print(width, 'passed')
        tab.close()
    browser.close()
