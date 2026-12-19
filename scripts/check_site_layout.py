"""Check DS01 through DS04 on the local site's public pages. Requires Python Playwright."""

from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import sync_playwright


ROOT = 'http://127.0.0.1:3176'
WIDTHS = (1440, 1024, 768, 375, 320)

AUDIT = r"""() => {
  const main = document.querySelector('main')
  const label = '.studio-label, .type-kicker, .eyebrow'
  const paper = 'rgb(255, 252, 244)'
  const tint = 'rgb(251, 245, 230)'
  const allowed = ['rgb(255, 255, 255)', paper, tint, 'rgb(247, 238, 214)', 'rgba(0, 0, 0, 0)']
  const green = ['rgb(63, 103, 89)', 'rgb(99, 132, 117)']
  const issues = []
  for (const [selector, color] of [['header.site-header', green[1]], ['footer.site-footer', green[0]]]) {
    const element = document.querySelector(selector)
    if (!element || getComputedStyle(element).backgroundColor !== color)
      issues.push('site chrome colour: ' + selector)
  }
  const isPanel = (node, surface) => {
    if (!node) return false
    const style = getComputedStyle(node)
    return style.backgroundColor === surface && parseFloat(style.borderTopWidth) > 0 &&
      parseFloat(style.borderTopLeftRadius) > 0
  }
  for (const card of main.querySelectorAll('.studio-content-card')) {
    const style = getComputedStyle(card)
    const sectionSurface = getComputedStyle(card.closest('section') ?? main).backgroundColor
    if (!['rgba(0, 0, 0, 0)', sectionSurface].includes(style.backgroundColor) ||
        style.backgroundImage !== 'none' || style.boxShadow !== 'none' ||
        style.borderTopWidth !== '1px' || parseFloat(style.borderTopLeftRadius) <= 0)
      issues.push('content cards must blend with their section and have a thin outline')
  }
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
  if (location.pathname === '/' && !main.querySelector('#experience a[href="/fractional-cto"]'))
    issues.push('the Home fractional CTO invitation must open the service page')
  if (location.pathname === '/fractional-cto' && !main.querySelector('a[href="/contact"]'))
    issues.push('the fractional CTO service must lead to Contact')
  if (location.pathname === '/fractional-cto') {
    const rows = [...main.querySelectorAll('#responsibility ul > li')]
    const labels = rows.map(row => row.querySelector(':scope > p'))
    if (labels.map(label => label?.textContent.trim()).join() !== 'Direction,Delivery,Team,Reliability')
      issues.push('fractional CTO must show four responsibility rows in reading order')
    if (rows.some((row, index) => {
      const label = labels[index]?.getBoundingClientRect()
      const heading = row.querySelector('h3')?.getBoundingClientRect()
      if (!label?.width || !heading?.width || !row.querySelector('h3 + p')?.checkVisibility()) return true
      const stacks = matchMedia('(width < 48rem)').matches
      return (stacks ? label.bottom > heading.top || Math.abs(label.left - heading.left) > 1
                     : label.right > heading.left) ||
        row.getBoundingClientRect().top < (rows[index - 1]?.getBoundingClientRect().bottom ?? -Infinity) - 1
    }))
      issues.push('fractional CTO responsibilities must align labels and keep each row visible')
  }
  if (location.pathname === '/about') {
    const support = main.querySelector('section[aria-labelledby="support-title"]')
    const links = [...(support?.querySelectorAll('details a') ?? [])].map(link => link.pathname)
    if (links.join() !== '/fractional-cto,/vibe-to-viable')
      issues.push('About must link to both services in the support disclosures')
    if (!main.querySelector('#amit-verma a[href="#story"]') ||
        main.querySelectorAll('#story ol > li h3').length !== 3 ||
        !main.querySelector('#story a[href="/portfolio#featured-foundation"]') ||
        !main.querySelector('#story a[href="/#engineering-engine"]'))
      issues.push('About must show the three-chapter story and its evidence links')
    if (!main.querySelector('#amit-verma a[href="/profile-assets/xaltris-profile.pdf"][download]') ||
        !main.querySelector('#amit-verma a[href="https://www.linkedin.com/in/amitrverma/"]') ||
        !main.querySelector('a[href="/contact"]'))
      issues.push('About must link to the profile, LinkedIn and Contact')
    if (main.querySelector('[aria-labelledby="colleagues-heading"], [aria-labelledby="clients-heading"]'))
      issues.push('About must show the support routes in place of testimonials')
  }
  if (location.pathname === '/vibe-to-viable') {
    if (!main.querySelector('a[href="/contact"]') || !main.querySelector('a[href="/portfolio#catalyser"]'))
      issues.push('Vibe to Viable must lead to Contact and the Catalyser example')
    const headings = [...main.querySelectorAll('#hardening h3')]
    const groups = headings.map(heading => heading.parentElement)
    const questions = ['Can customers use it safely?', 'Will it hold up when things go wrong?', 'Can we keep it running as it grows?']
    const pairs = ['Account access,Data protection', 'Interrupted tasks,Safer updates', 'Early warnings,Room to grow']
    if (headings.map(heading => heading.textContent.trim()).join() !== questions.join() ||
        groups.some((group, index) => [...group.querySelectorAll('dt')].map(term => term.textContent.trim()).join() !== pairs[index] ||
          [...group.querySelectorAll('dt')].some(term => !term.nextElementSibling?.matches('dd') ||
            !term.nextElementSibling.textContent.trim() || !term.nextElementSibling.checkVisibility()) || group.querySelector('svg')))
      issues.push('Vibe to Viable must show the six checks under their three launch questions')
    const columns = matchMedia('(min-width: 64rem)').matches
    const bounds = groups.map(group => group.getBoundingClientRect())
    const dividerWidths = groups.map(group => {
      const style = getComputedStyle(group)
      return columns ? parseFloat(style.borderInlineEndWidth) : parseFloat(style.borderBottomWidth)
    })
    if (groups.length === 3 && (dividerWidths.join() !== '1,1,0' || bounds.slice(1).some((box, index) =>
      columns ? Math.abs(box.top - bounds[index].top) > 1 || box.left < bounds[index].right - 1
              : Math.abs(box.left - bounds[index].left) > 1 || box.top < bounds[index].bottom - 1)))
      issues.push('Vibe to Viable launch questions must have divided columns on desktop and stack on smaller screens')
  }
  for (const frame of main.querySelectorAll('[aria-roledescription="carousel"]')) {
    const previous = frame.querySelector('button[aria-label^="Previous "]')
    const next = frame.querySelector('button[aria-label^="Next "]')
    const slides = document.getElementById(next?.getAttribute('aria-controls'))
    if (!previous || !next || !slides) {
      issues.push('missing paired carousel controls')
      continue
    }
    const { top, height } = frame.getBoundingClientRect()
    const left = previous.getBoundingClientRect()
    const right = next.getBoundingClientRect()
    const card = slides.getBoundingClientRect()
    const middle = top + height / 2
    if ([left, right].some(button => Math.abs(button.top + button.height / 2 - middle) > 2) ||
        left.right > card.left || right.left < card.right)
      issues.push('carousel controls must flank the card at its vertical centre')
    if ([...frame.querySelectorAll('p, span, small, output, div')].some(child =>
        !child.closest('.sr-only') && child.checkVisibility({visibilityProperty:true}) &&
        /^(?:(?:slide|project|testimonial)\s+)?\d+\s*(?:of|\/)\s*\d+$/i.test(child.innerText.trim())))
      issues.push('carousel must omit a visible position counter')
  }
  if (location.pathname === '/portfolio') {
    if (main.querySelectorAll('[aria-roledescription="carousel"]').length !== 2)
      issues.push('expected client and colleague carousels')
    const order = [...main.children].map(section => section.id || section.getAttribute('aria-labelledby'))
    const expected = ['startup-ai-work', 'clients-heading', 'featured-foundation', 'colleagues-heading']
    if (order.slice(1).join() !== expected.join())
      issues.push('portfolio reading order')

    if (main.firstElementChild.querySelector('p:not(.studio-label), nav'))
      issues.push('portfolio heading should stand on its own')

    const panels = [...main.querySelectorAll('#portfolio-panels > article')]
    const tabs = [...main.querySelectorAll('#startup-ai-work [role="tab"]')]
    if (panels.map(panel => panel.id).join() !== 'veltrix,sarasai,stocai,catalyser,panoptic,virtuoso' || tabs.length !== panels.length ||
        tabs.filter(tab => tab.getAttribute('aria-selected') === 'true').length !== 1 ||
        tabs.some((tab, index) => tab.getAttribute('aria-controls') !== panels[index].id ||
          tab.id !== panels[index].getAttribute('aria-labelledby') ||
          panels[index].hidden !== (tab.getAttribute('aria-selected') !== 'true')))
      issues.push('expected six project tabs with only the selected panel visible')
    for (const panel of panels) {
      const labels = [...panel.querySelectorAll('details dt')].map(term => term.textContent.trim())
      const figure = panel.querySelector('figure[aria-labelledby]')
      if (labels.join() !== 'Engineering,Technology' || !figure || !document.getElementById(figure.getAttribute('aria-labelledby')))
        issues.push('missing engineering, technology or illustration for ' + panel.id)
      if (!isPanel(panel.querySelector('.project-outcome'), tint))
        issues.push('missing distinct project outcome for ' + panel.id)
    }
    if (main.querySelector('#virtuoso .studio-label')?.textContent.trim() !== 'MVP')
      issues.push('Virtuoso must be presented as an MVP')
    const corporate = document.getElementById('featured-foundation')
    const corporateText = corporate?.textContent
    if (!['16', 'Enterprise software solutions built at Capita', '12 additional applications', 'mIntouch', 'BNY Mellon', 'Azure']
        .every(term => corporateText?.includes(term)) || !corporate?.querySelector('#corporate-systems'))
      issues.push('missing corporate work detail')
    const lifecycle = corporate?.querySelector('#enterprise-lifecycle')
    const products = [...(lifecycle?.querySelectorAll('article h4') ?? [])].map(node => node.textContent.trim())
    const operationDetails = [...(lifecycle?.querySelectorAll('article > details') ?? [])]
    const applications = [...(corporate?.querySelectorAll('[aria-labelledby="enterprise-applications"] details') ?? [])]
    if (products.join() !== 'WorkWatch,Exion,iQAT,DigiScore' || operationDetails.length !== 4 || applications.length !== 4 ||
        [...operationDetails, ...applications].some(details => !details.querySelector('summary + p')?.textContent.trim()))
      issues.push('corporate experience must show four operations products and four application disclosures')
    if (main.querySelector('a[href^="/case-studies/"]') ||
        [...main.querySelectorAll('details')].some(details => !details.closest('#featured-foundation, #portfolio-panels')))
      issues.push('portfolio should contain inline summaries only')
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
        (surface && (!allowed.includes(style.backgroundColor) || style.backgroundImage !== 'none')) ||
        (node.matches('.studio-hero') && style.backgroundColor !== paper))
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
    summaries = {
        'veltrix': 'veltrix', 'sarasai': 'sarasai', 'stocai': 'stocai',
        'catalyser': 'catalyser', 'panoptic': 'panoptic', 'virtuoso': 'virtuoso',
        'corporate-longitudinal': 'featured-foundation',
    }
    report_slugs = ('veltrix', 'sarasai', 'stocai', 'corporate-longitudinal', 'ferox', 'neurocient')
    redirects = {
        '/case-studies/' + slug: '/portfolio#' + fragment for slug, fragment in summaries.items()
    }
    redirects.update({
        '/case-studies/' + slug + '-case-study.pdf':
        '/portfolio#' + summaries[slug] if slug in summaries else '/portfolio'
        for slug in report_slugs
    })
    redirects.update({
        '/case-studies/ferox': '/portfolio', '/case-studies/neurocient': '/portfolio',
        '/profile': '/about',
    })
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page()
        page.route('**/*', lambda route: route.continue_()
                   if route.request.url.startswith(ROOT + '/') and '/ingest' not in route.request.url
                   else route.abort())
        sitemap = page.request.get(ROOT + '/sitemap.xml', max_redirects=0)
        paths = {urlsplit(loc.text).path or '/' for loc in
                 ElementTree.fromstring(sitemap.body()).findall('.//{*}loc')}
        essays = Path(__file__).resolve().parents[1] / 'src/content/blog'
        expected = {'/', '/portfolio', '/about', '/blog', '/contact', '/fractional-cto', '/vibe-to-viable', '/for-good'}
        expected.update('/blog/' + file.stem for file in essays.glob('*.mdx'))
        if paths != expected:
            raise ValueError(f'Unexpected routes in the local sitemap: {paths}')
        paths.update(['/privacy', '/terms'])
        for path, destination in redirects.items():
            response = page.request.get(ROOT + path, max_redirects=0)
            if response.status != 308 or response.headers.get('location') != destination:
                failures.append((path, 'expected a permanent redirect to ' + destination))
        for slug in report_slugs:
            path = '/case-studies/' + slug + '-case-study%2Epdf'
            response = page.request.get(ROOT + path, max_redirects=0)
            if response.status not in (308, 404):
                failures.append((path, 'superseded PDF must be unavailable'))
        for path in sorted(paths):
            response = page.goto(ROOT + path, wait_until='domcontentloaded')
            if not response or response.status != 200:
                failures.append((path, 'HTTP failure'))
                continue
            page.wait_for_selector('main')
            if path == '/portfolio':
                page.get_by_role('tablist', name='Selected work').wait_for()
            page.evaluate('document.fonts.ready')
            for width in WIDTHS:
                page.set_viewport_size({'width': width, 'height': 900})
                page.evaluate('new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))')
                issues = page.evaluate(AUDIT)
                if issues:
                    failures.append((path, width, issues))
        page.set_viewport_size({'width': 1440, 'height': 900})
        page.goto(ROOT + '/vibe-to-viable')
        page.locator('#hardening dl').first.evaluate('''list => {
          list.querySelector('dd').hidden = true
          list.parentElement.parentElement.style.display = 'block'
        }''')
        if not {'Vibe to Viable must show the six checks under their three launch questions',
                'Vibe to Viable launch questions must have divided columns on desktop and stack on smaller screens'} <= set(page.evaluate(AUDIT)):
            failures.append(('/vibe-to-viable', 'launch check audit missed hidden copy or stacked desktop groups'))

        page.emulate_media(reduced_motion='reduce')
        for width in (375, 1440):
            page.set_viewport_size({'width': width, 'height': 900})
            page.goto(ROOT + '/portfolio#featured-foundation')
            corporate = page.locator('#featured-foundation')
            if corporate.get_by_role('button', name='Replay flow').count():
                failures.append(('/portfolio#featured-foundation', width, 'replay visible with reduced motion'))
            for summary in corporate.locator('details > summary').all():
                summary.press('Enter')
                if not summary.locator('xpath=following-sibling::p').is_visible():
                    failures.append(('/portfolio#featured-foundation', width, 'keyboard did not open ' + summary.inner_text()))
                summary.press('Space')
                if summary.locator('xpath=following-sibling::p').is_visible():
                    failures.append(('/portfolio#featured-foundation', width, 'keyboard did not close ' + summary.inner_text()))
        page.emulate_media(reduced_motion='no-preference')

        for width in (375, 1440):
            page.set_viewport_size({'width': width, 'height': 900})
            path = '/portfolio#panoptic'
            page.goto(ROOT + '/about')
            page.goto(ROOT + path)
            tabs = page.get_by_role('tablist', name='Selected work')
            page.get_by_role('tab', name='Panoptic', selected=True).wait_for()
            if not tabs.evaluate(
                '''node => node.getBoundingClientRect().top >=
                   document.querySelector('header').getBoundingClientRect().bottom'''):
                failures.append((path, width, 'fragment hid the project tabs behind the header'))
            page.evaluate("location.hash = 'stocai'")
            current = page.get_by_role('tab', name='Better Corporate Life', selected=True)
            current.press('End')
            page.get_by_role('tab', name='Virtuoso', selected=True).press('ArrowRight')
            page.get_by_role('tab', name='Veltrix', selected=True).press('ArrowLeft')
            page.get_by_role('tab', name='Virtuoso', selected=True).press('Home')
            page.get_by_role('tab', name='Veltrix', selected=True).wait_for()
            disclosure = page.get_by_role('tabpanel').locator('summary')
            disclosure.press('Enter')
            if not page.get_by_role('tabpanel').get_by_text('PostgreSQL', exact=True).is_visible():
                failures.append((path, width, 'keyboard did not open engineering and technology'))

        page.goto(ROOT + '/portfolio')
        page.evaluate('''() => {
          const frame = document.querySelector('[aria-labelledby="clients-heading"][aria-roledescription="carousel"]')
          const count = document.createElement('p')
          count.textContent = '1 of 6'
          frame.querySelector('#clients-testimonials figure').prepend(count)
          frame.querySelector('button').style.top = '0'
          document.querySelector('#veltrix .project-outcome').className = 'project-outcome'
          document.querySelector('#enterprise-lifecycle article details').remove()
        }''')
        broken = page.evaluate(AUDIT)
        if not {'carousel controls must flank the card at its vertical centre',
                'carousel must omit a visible position counter'} <= set(broken):
            failures.append(('/portfolio', 'carousel audit did not reject the top arrows and visible counter'))
        if not {'missing distinct project outcome for veltrix',
                'corporate experience must show four operations products and four application disclosures'} <= set(broken):
            failures.append(('/portfolio', 'evidence audit missed the unstyled outcome or missing disclosure'))

        page.goto(ROOT + '/vibe-to-viable')
        page.locator('.studio-content-card').first.evaluate("card => card.style.backgroundColor = '#ddd'")
        if 'content cards must blend with their section and have a thin outline' not in page.evaluate(AUDIT):
            failures.append(('/vibe-to-viable', 'content card audit missed a contrasting fill'))

        page.goto(ROOT + '/fractional-cto')
        page.locator('#responsibility ul').evaluate('''list => {
          list.style.display = 'grid'
          list.style.gridTemplateColumns = '1fr 1fr'
          list.querySelector('li > p').prepend('01 · ')
        }''')
        if not {'fractional CTO must show four responsibility rows in reading order',
                'fractional CTO responsibilities must align labels and keep each row visible'} <= set(page.evaluate(AUDIT)):
            failures.append(('/fractional-cto', 'responsibility audit missed numbering or the two-column arrangement'))
        browser.close()
    print(f'{len(paths)} pages at {len(WIDTHS)} widths, {len(failures)} failures')
    for failure in failures:
        print(failure)
    return int(bool(failures))


if __name__ == '__main__':
    raise SystemExit(check())
