"""Check DS01 through DS04 on the local site's public pages. Requires Python Playwright."""

from argparse import ArgumentParser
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
  const white = 'rgb(255, 255, 255)'
  const allowed = [white, paper, tint, 'rgb(247, 238, 214)', 'rgba(0, 0, 0, 0)']
  const green = ['rgb(63, 103, 89)', 'rgb(99, 132, 117)']
  const issues = []
  const isCssVisible = element => element?.checkVisibility({visibilityProperty: true, opacityProperty: true})
  for (const [selector, color] of [['header.site-header', green[1]], ['footer.site-footer', green[0]]]) {
    const element = document.querySelector(selector)
    if (!element || getComputedStyle(element).backgroundColor !== color)
      issues.push('site chrome colour: ' + selector)
  }
  for (const action of document.querySelectorAll('.primary-cta')) {
    if (!isCssVisible(action)) continue
    const style = getComputedStyle(action)
    if (style.color !== white || (!action.matches(':hover') && style.backgroundColor !== 'rgb(165, 63, 67)'))
      issues.push('primary actions must use the shared red fill and white text')
  }
  const footerAction = document.querySelector('footer.site-footer a.primary-cta[href="/contact"]')
  const footerActionStyle = footerAction && getComputedStyle(footerAction)
  if (!isCssVisible(footerAction) || footerActionStyle.borderTopWidth !== '1px' ||
      footerActionStyle.borderTopColor !== 'rgb(223, 207, 153)')
    issues.push('footer contact action must use the primary style with a gold border')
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
  const detailTargets = { '/fractional-cto': '#responsibility', '/vibe-to-viable': '#hardening' }
  const detailTarget = detailTargets[location.pathname]
  if (detailTarget) {
    const hero = main.querySelector('.studio-hero')
    const heading = hero?.querySelector('h1')
    const title = heading?.getBoundingClientRect()
    const leads = hero?.querySelectorAll('p:not(.studio-label)')
    const lead = leads?.[0]?.getBoundingClientRect()
    const links = [...(hero?.querySelectorAll('a') ?? [])]
    const wide = matchMedia('(min-width: 64rem)').matches
    if (!isCssVisible(heading) || leads?.length !== 1 || !isCssVisible(leads[0]) || !leads[0].textContent.trim() ||
        links.map(link => link.getAttribute('href')).join() !== '/contact,' + detailTarget ||
        links.some(link => !isCssVisible(link) || link.getBoundingClientRect().top < lead.bottom - 1) ||
        !main.querySelector(detailTarget) ||
        (wide ? lead.left < title.right - 1 : title.bottom > lead.top))
      issues.push('service hero must pair a headline and one explainer with enquiry and detail links')
  }
  if (location.pathname === '/contact') {
    const phone = matchMedia('(width < 48rem)').matches
    const enquiry = main.querySelector('form')
    const form = enquiry?.getBoundingClientRect()
    const channels = [...main.querySelectorAll('a[href^="https://wa.me/"], a[href^="mailto:"], a[href^="tel:"]')]
      .filter(isCssVisible)
    const profile = [...main.querySelectorAll('a[download]')].filter(isCssVisible)
    const intro = main.firstElementChild
    const followUp = main.lastElementChild
    if (!intro?.matches('.studio-hero') || getComputedStyle(intro).backgroundColor !== paper ||
        !followUp?.matches('section') || !isCssVisible(followUp) || getComputedStyle(followUp).backgroundColor !== white ||
        profile[0]?.closest('section') !== (phone ? followUp : intro) ||
        (!phone && channels.some(link => !followUp.contains(link))))
      issues.push('contact must follow its pale gold intro with a white profile or channels section')
    if (!isCssVisible(enquiry) || channels.length !== 3 || profile.length !== 1 ||
        (phone && (channels.some(link => link.getBoundingClientRect().bottom > form.top) ||
          profile[0].getBoundingClientRect().top < form.bottom)))
      issues.push('contact channels must appear once and precede the form and profile on phones')
  }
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
    if (!support?.previousElementSibling || !support.nextElementSibling || getComputedStyle(support).backgroundColor !== tint ||
        getComputedStyle(support.previousElementSibling).backgroundColor !== white ||
        getComputedStyle(support.nextElementSibling).backgroundColor !== white)
      issues.push('About must alternate white, light gold and white after the introduction')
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
  if (location.pathname === '/blog') {
    const listing = main.querySelector('section:has(a[href^="/blog/"])')
    if (!listing?.nextElementSibling || getComputedStyle(listing).backgroundColor !== white ||
        getComputedStyle(listing.nextElementSibling).backgroundColor !== tint)
      issues.push('Blog must distinguish the article index from the closing prompt')
    const lead = listing?.querySelector('#latest-note')
    const archive = listing?.querySelector('#note-archive')
    const rows = [...(archive?.querySelectorAll('li') ?? [])]
    const links = [...(listing?.querySelectorAll('a[href^="/blog/"]') ?? [])]
    const dates = links.map(link => link.querySelector('time')?.dateTime).filter(Boolean)
    if (!lead || getComputedStyle(lead).backgroundColor !== tint ||
        links[0] !== lead.querySelector('a') || !archive || !rows.length ||
        new Set(links.map(link => link.pathname)).size !== links.length ||
        dates.some((date, index) => index && date > dates[index - 1]) ||
        rows.some((row, index) => {
          const style = getComputedStyle(row)
          return style.borderInlineStartWidth !== '0px' || style.borderTopLeftRadius !== '0px' ||
            (index < rows.length - 1 && style.borderBottomWidth !== '1px')
        }))
      issues.push('Blog must lead with the latest essay and show earlier posts once in ruled rows')
  }
  if (location.pathname.startsWith('/blog/')) {
    const masthead = main.querySelector('article > .article-intro')
    const body = main.querySelector('#essay-body')
    const end = main.querySelector('aside[aria-labelledby="keep-reading-title"]')
    const related = [...(end?.querySelectorAll('a[href^="/blog/"]') ?? [])]
    if (!masthead?.querySelector('a[href="/blog"]') || !masthead.querySelector('h1') ||
        !masthead.querySelector('.blog-essay-meta') || getComputedStyle(masthead).backgroundColor !== paper ||
        !body || getComputedStyle(body).backgroundColor !== white || !end ||
        getComputedStyle(end).backgroundColor !== tint || !end.querySelector('a[href="/blog"]') ||
        related.length !== 1 || related[0].pathname === location.pathname ||
        document.querySelector('#quick-contact'))
      issues.push('posts must provide a pale gold header, white reading area and a related essay at the end')
  }
  if (location.pathname === '/profile') {
    const introHeading = main.querySelector('h1')
    const method = main.querySelector('#ways-to-work')
    const diagram = method?.querySelector('figure')
    const roles = ['Project knowledge', 'Original Intelligence', 'AI agents', 'Engineering OS', 'Engineering Kit']
    if (introHeading?.textContent.trim() !== 'One-Person Software Engineering Team.' ||
        introHeading.querySelector('em')?.textContent !== 'Team.' ||
        !isCssVisible(diagram) || [...diagram.querySelectorAll('h3')].map(h => h.textContent).join() !== roles.join())
      issues.push('Profile must show the boutique headline and the complete Engineering Engine illustration')
    const sections = [...main.querySelectorAll(':scope > section')]
    const surfaces = sections.map(section => getComputedStyle(section).backgroundColor)
    if (surfaces.join('|') !== [paper, white, tint, white].join('|'))
      issues.push('Profile must open with pale gold and alternate white and light gold')
    for (const section of [sections[0], sections.at(-1)]) {
      const selectors = ['a.primary-cta[href="/contact"]', 'a[href="/profile-assets/xaltris-profile.pdf"][download]']
      if (selectors.some(selector => !section?.querySelector(selector)?.checkVisibility({visibilityProperty: true})))
        issues.push('Profile intro and close must each offer a visible contact link and PDF download')
    }
    const projects = [...main.querySelectorAll('#work li')]
    const destinations = ['/portfolio#veltrix', '/portfolio#sarasai', '/portfolio#stocai']
    if (!main.querySelector('a[href="/#engineering-engine"]') ||
        projects.map(project => project.querySelector('a')?.getAttribute('href')).join() !== destinations.join())
      issues.push('Profile must link to the Engine and the three prior client engagements')
    const wide = matchMedia('(min-width: 64rem)').matches
    const bounds = projects.map(project => project.getBoundingClientRect())
    if (projects.slice(1).some((project, index) => {
      const style = getComputedStyle(project)
      const previous = bounds[index]
      const current = bounds[index + 1]
      return wide
        ? style.borderInlineStartWidth !== '1px' || Math.abs(current.top - previous.top) > 1 || current.left < previous.right - 1
        : style.borderTopWidth !== '1px' || Math.abs(current.left - previous.left) > 1 || current.top < previous.bottom - 1
    })) issues.push('Profile client engagements must use three ruled columns on desktop and stack on phones')
  }
  if (location.pathname === '/vibe-to-viable') {
    if (!main.querySelector('a[href="/contact"]') || !main.querySelector('a[href="/portfolio#catalyser"]'))
      issues.push('Vibe to Viable must lead to Contact and the Catalyser example')
    const surfaces = [...main.querySelectorAll(':scope > section')].map(section => getComputedStyle(section).backgroundColor)
    if (surfaces.join('|') !== [paper, white, tint, white, tint, white].join('|'))
      issues.push('Vibe to Viable must alternate white and light gold after the pale gold intro')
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
    const sections = [...main.children]
    const order = sections.map(section => section.id || section.getAttribute('aria-labelledby'))
    const expected = ['startup-ai-work', 'clients-heading', 'featured-foundation', 'colleagues-heading']
    if (order.slice(1, -1).join() !== expected.join())
      issues.push('portfolio reading order')
    if (sections.map(section => getComputedStyle(section).backgroundColor).join('|') !==
        [paper, white, tint, white, tint, white].join('|'))
      issues.push('portfolio sections must alternate white and light gold after the introduction')
    const closing = main.lastElementChild
    if (!isCssVisible(closing?.querySelector('h2')) || !isCssVisible(closing?.querySelector('a[href="/contact"]')))
      issues.push('portfolio must close with a visible contact prompt after the testimonials')

    const intro = main.firstElementChild
    const heading = intro.querySelector('h1')
    const leads = intro.querySelectorAll('p:not(.studio-label)')
    const title = heading?.getBoundingClientRect()
    const lead = leads[0]?.getBoundingClientRect()
    const wide = matchMedia('(min-width: 64rem)').matches
    if (!isCssVisible(heading) || leads.length !== 1 || !isCssVisible(leads[0]) ||
        !leads[0].textContent.trim() || intro.querySelector('nav') ||
        (wide ? lead.left < title.right - 1 : lead.top < title.bottom - 1))
      issues.push('portfolio intro must place one explainer beside the heading on desktop and below it on phones')

    const work = main.querySelector('#startup-ai-work')
    const tablist = work?.querySelector('[role="tablist"]')
    const panels = [...main.querySelectorAll('#portfolio-panels > article')]
    const tabs = [...(tablist?.querySelectorAll('[role="tab"]') ?? [])]
    const phone = matchMedia('(width < 48rem)').matches
    const workStyle = work && getComputedStyle(work)
    if (!workStyle || workStyle.backgroundColor !== white ||
        workStyle.borderBottomWidth !== '1px' || workStyle.borderBottomColor !== 'rgb(223, 207, 153)')
      issues.push('selected work must use white with a divider before testimonials')
    if (phone && tablist) {
      const row = tablist.getBoundingClientRect()
      const first = tabs[0]?.getBoundingClientRect()
      const panel = panels.find(panel => !panel.hidden)?.getBoundingClientRect()
      if (!first || getComputedStyle(tablist).overflowX !== 'auto' || tablist.scrollWidth <= tablist.clientWidth ||
          tabs.some(tab => Math.abs(tab.getBoundingClientRect().top - first.top) > 1) ||
          !panel?.width || panel.top < row.bottom || panel.top - row.bottom > 24)
        issues.push('phone projects must scroll in one row directly above the selected panel')
    }
    if (!phone && tablist && (getComputedStyle(tablist).display !== 'grid' || tablist.scrollWidth > tablist.clientWidth + 1))
      issues.push('wider layouts must keep the project tab grid')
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
        paths.update(['/privacy', '/profile', '/terms'])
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
        page.goto(ROOT + '/profile')
        page.locator('main .studio-hero a[download]').evaluate("link => link.style.visibility = 'hidden'")
        if 'Profile intro and close must each offer a visible contact link and PDF download' not in page.evaluate(AUDIT):
            failures.append(('/profile', 'profile audit missed a hidden intro download'))
        page.locator('#work ul').evaluate("list => list.style.display = 'block'")
        if 'Profile client engagements must use three ruled columns on desktop and stack on phones' not in page.evaluate(AUDIT):
            failures.append(('/profile', 'profile audit missed client engagements incorrectly stacked on desktop'))
        page.goto(ROOT + '/vibe-to-viable')
        page.locator('#hardening').evaluate("section => section.style.backgroundColor = 'var(--surface-tint)'")
        if 'Vibe to Viable must alternate white and light gold after the pale gold intro' not in page.evaluate(AUDIT):
            failures.append(('/vibe-to-viable', 'section colour audit missed consecutive light-gold sections'))
        page.locator('#hardening').evaluate("section => section.style.removeProperty('background-color')")
        page.locator('#hardening dl').first.evaluate('''list => {
          list.querySelector('dd').hidden = true
          list.parentElement.parentElement.style.display = 'block'
        }''')
        if not {'Vibe to Viable must show the six checks under their three launch questions',
                'Vibe to Viable launch questions must have divided columns on desktop and stack on smaller screens'} <= set(page.evaluate(AUDIT)):
            failures.append(('/vibe-to-viable', 'launch check audit missed hidden copy or stacked desktop groups'))
        page.locator('.studio-hero a[href="#hardening"]').evaluate('''link => {
          link.style.transition = 'none'
          link.style.visibility = 'hidden'
        }''')
        if 'service hero must pair a headline and one explainer with enquiry and detail links' not in page.evaluate(AUDIT):
            failures.append(('/vibe-to-viable', 'service intro audit missed a hidden detail link'))

        page.set_viewport_size({'width': 375, 'height': 667})
        page.goto(ROOT + '/contact')
        page.get_by_role('button', name='Send message').wait_for()
        if not page.get_by_role('button', name='Send message').evaluate(
                'button => button.getBoundingClientRect().bottom <= innerHeight'):
            failures.append(('/contact', 'Send message is below the first screen on a 375 × 667 phone'))
        page.get_by_role('navigation', name='Contact options').evaluate(
            "nav => document.querySelector('form').after(nav)")
        if 'contact channels must appear once and precede the form and profile on phones' not in page.evaluate(AUDIT):
            failures.append(('/contact', 'contact audit missed mobile channels below the form'))
        page.locator('main > section:last-child').evaluate('''section => {
          section.style.transition = 'none'
          section.style.backgroundColor = '#fbf5e6'
        }''')
        if 'contact must follow its pale gold intro with a white profile or channels section' not in page.evaluate(AUDIT):
            failures.append(('/contact', 'contact audit missed the tinted follow-up section'))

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
            page.wait_for_function('''() => {
              const list = document.querySelector('#startup-ai-work [role="tablist"]').getBoundingClientRect()
              const active = document.querySelector('#startup-ai-work [aria-selected="true"]').getBoundingClientRect()
              return active.left >= list.left - 1 && active.right <= list.right + 1
            }''')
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

        page.set_viewport_size({'width': 375, 'height': 900})
        page.goto(ROOT + '/portfolio')
        tablist = page.get_by_role('tablist', name='Selected work')
        tablist.evaluate('''node => {
          node.style.flexWrap = 'wrap'
          node.closest('section').style.backgroundColor = '#f7eed6'
        }''')
        if not {'phone projects must scroll in one row directly above the selected panel',
                'selected work must use white with a divider before testimonials'} <= set(page.evaluate(AUDIT)):
            failures.append(('/portfolio', 'selected work audit missed stacked phone tabs or the previous gold surface'))

        page.set_viewport_size({'width': 1440, 'height': 900})
        page.goto(ROOT + '/portfolio')
        page.evaluate('''() => {
          const frame = document.querySelector('[aria-labelledby="clients-heading"][aria-roledescription="carousel"]')
          frame.closest('section').style.backgroundColor = '#fff'
          const footerAction = document.querySelector('footer .primary-cta')
          footerAction.style.transition = 'none'
          footerAction.style.backgroundColor = '#fff'
          footerAction.style.borderColor = 'transparent'
          const count = document.createElement('p')
          count.textContent = '1 of 6'
          frame.querySelector('#clients-testimonials figure').prepend(count)
          frame.querySelector('button').style.top = '0'
          document.querySelector('#veltrix .project-outcome').className = 'project-outcome'
          document.querySelector('#enterprise-lifecycle article details').remove()
          const closingLink = document.querySelector('main > section:last-child a')
          closingLink.style.transition = 'none'
          closingLink.style.opacity = '0'
        }''')
        broken = page.evaluate(AUDIT)
        if not {'primary actions must use the shared red fill and white text',
                'footer contact action must use the primary style with a gold border'} <= set(broken):
            failures.append(('/portfolio', 'primary action audit missed the footer with a white fill or transparent border'))
        if 'portfolio sections must alternate white and light gold after the introduction' not in broken:
            failures.append(('/portfolio', 'colour audit missed adjacent white sections'))
        if not {'carousel controls must flank the card at its vertical centre',
                'carousel must omit a visible position counter'} <= set(broken):
            failures.append(('/portfolio', 'carousel audit did not reject the top arrows and visible counter'))
        if not {'missing distinct project outcome for veltrix',
                'corporate experience must show four operations products and four application disclosures'} <= set(broken):
            failures.append(('/portfolio', 'evidence audit missed the unstyled outcome or missing disclosure'))
        if 'portfolio must close with a visible contact prompt after the testimonials' not in broken:
            failures.append(('/portfolio', 'portfolio audit missed a hidden closing contact link'))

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
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=3176, help='Local website port')
    ROOT = f'http://127.0.0.1:{parser.parse_args().port}'
    raise SystemExit(check())
