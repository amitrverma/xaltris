"""Check the local rendered homepage against the approved design and destinations."""

import argparse
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


AUDIT = r"""() => {
  const main = document.querySelector('main.studio-home')
  if (!main) throw Error('Expected Xaltris homepage')
  const errors = []
  const visible = e => e && e.checkVisibility({opacityProperty:true, visibilityProperty:true})
  const sections = [...main.querySelectorAll('section')].filter(visible)
  const text = main.innerText.replace(/\s+/g, ' ')
  const ids = ['why-xaltris', 'engineering-engine']
  const positions = ids.map(id => sections.findIndex(s => s.id === id))
  const surfaces = {
    hero: 'rgb(255, 252, 244)',
    'engineering-engine': 'rgb(251, 245, 230)',
    faq: 'rgb(251, 245, 230)',
  }
  if (positions.some((n,i) => n < 0 || (i && n <= positions[i-1]))) errors.push('section-order')
  if (document.documentElement.scrollWidth > innerWidth) errors.push('overflow')
  const hero = main.querySelector('h1')
  if (!visible(hero) || Math.round(hero.offsetHeight / parseFloat(getComputedStyle(hero).lineHeight)) !== 3)
    errors.push('hero-lines')
  for (const s of sections) {
    const label = s.querySelector('.studio-label')
    const heading = s.querySelector('h2')
    const name = s.id || 'hero'
    if (!visible(label) || !label.innerText.trim()) errors.push('eyebrow:' + name)
    else if (heading && Math.abs(label.getBoundingClientRect().left - heading.getBoundingClientRect().left) > 1)
      errors.push('alignment:' + name)
    // DS01: DOM order alone misses a translated diagram or a raised side column.
    if (visible(label)) {
      const top = label.getBoundingClientRect().top
      const raised = [...s.querySelectorAll('*')].some(el => {
        if (label.contains(el) || !visible(el) || el.classList.contains('sr-only')) return false
        const content = el.matches('svg,img,video,canvas,button,input,iframe') ||
          [...el.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim())
        return content && el.getBoundingClientRect().top < top - 1
      })
      if (raised) errors.push('above-eyebrow:' + name)
    }
    // DS02: check the first painted section background, including its wrapper.
    const expectedColor = surfaces[name] ?? 'rgb(255, 255, 255)'
    for (let layer = s; layer; layer = layer.parentElement) {
      const style = getComputedStyle(layer)
      if (style.backgroundImage === 'none' && style.backgroundColor === 'rgba(0, 0, 0, 0)') continue
      if (style.backgroundImage !== 'none' || style.backgroundColor !== expectedColor)
        errors.push('background:' + name)
      break
    }
    if (['why-xaltris','engineering-engine'].includes(name)) {
      const diagram = s.querySelector(name === 'why-xaltris' ? 'svg.lucide-handshake' : 'figure svg')
      if (!visible(diagram)) errors.push('diagram:' + name)
      if (s.getAnimations({subtree:true}).length || s.querySelector('button[aria-label*="animation" i]'))
        errors.push('motion:' + name)
    }
  }
  const oi = text.indexOf('Original Intelligence')
  if (oi < 0 || text.indexOf('Artificial Intelligence') < oi) errors.push('oi-before-ai')
  if (/decid\w* what[’']s worth building/i.test(text)) errors.push('oi-regression')
  const engine = main.querySelector('#engineering-engine')
  if (engine) {
    if (engine.querySelector('.studio-label')?.textContent.trim() !== 'O+AI')
      errors.push('engine-label')
    if (['how-i-work', 'examples'].some(id => !main.querySelector('div#' + id)?.contains(engine)))
      errors.push('engine-fragments')

    const figure = engine.querySelector('figure')
    const methodHeadings = [...engine.querySelectorAll('h3')].filter(heading => !figure?.contains(heading))
    const methodDescriptions = methodHeadings.map(heading => heading.nextElementSibling)
    const bridge = [...engine.querySelectorAll('p')].find(p => p.textContent.trim() ===
      'I built the Xaltris Engineering Engine to bring the two together. It gives the agents the business context and engineering standards I use in my own work.')
    const headingBox = engine.querySelector('h2')?.getBoundingClientRect()
    const figureBox = figure?.getBoundingClientRect()
    const proseBox = bridge?.parentElement.getBoundingClientRect()
    const phone = matchMedia('(width < 48rem)').matches
    const wide = matchMedia('(min-width: 64rem)').matches
    const firstMethodBox = methodHeadings[0]?.getBoundingClientRect()
    const secondMethodBox = methodHeadings[1]?.getBoundingClientRect()
    if (methodHeadings.map(heading => heading.innerText.replace(/\s+/g, ' ').trim()).join('|') !==
        'OI Original Intelligence|AI Artificial Intelligence' || !headingBox || !figureBox || !proseBox ||
        secondMethodBox.top < firstMethodBox.top - 1 ||
        (Math.abs(secondMethodBox.top - firstMethodBox.top) <= 1 && secondMethodBox.left <= firstMethodBox.left) ||
        methodHeadings.some(heading => wide
          ? heading.getBoundingClientRect().left < headingBox.right - 1
          : heading.getBoundingClientRect().top < proseBox.bottom - 1) ||
        (wide && firstMethodBox.top > headingBox.bottom) ||
        (phone && firstMethodBox.top < figureBox.bottom - 1) ||
        methodDescriptions.some(p => !visible(p) || (!phone && p.getBoundingClientRect().bottom > figureBox.top + 1)))
      errors.push('engine-explanations')
    const intro = bridge?.nextElementSibling
    if (!intro?.textContent.trim().startsWith('We agree on what your software needs to do') ||
        !intro.nextElementSibling?.textContent.trim().startsWith('I use those criteria to check') ||
        (figureBox && proseBox && (wide
          ? proseBox.right > figureBox.left + 1
          : proseBox.bottom > figureBox.top + 1)))
      errors.push('engine-bridge')
  }
  if (/\brebook\w*\b|\bbooking\b.{0,120}\bpayment\b|\bpayment\b.{0,120}\bbooking\b/i.test(text))
    errors.push('booking-story')
  const faq = sections.at(-1)
  const faqRows = faq?.id === 'faq' && [...faq.querySelectorAll('details')]
  if (!faqRows || !faqRows[0]?.querySelector('summary')) {
    errors.push('missing-faq')
  } else {
    const heading = faq.querySelector('h2')?.getBoundingClientRect()
    const firstRow = faqRows[0].getBoundingClientRect()
    const wide = matchMedia('(min-width: 64rem)').matches
    if (!heading || (wide ? firstRow.left < heading.right - 1 || Math.abs(firstRow.top - heading.top) > 1 :
      firstRow.top < heading.bottom - 1 || Math.abs(firstRow.left - heading.left) > 1))
      errors.push('faq-layout')

    const listStyle = getComputedStyle(faqRows[0].parentElement)
    if (listStyle.borderTopWidth !== '1px' || listStyle.borderBottomWidth !== '1px' ||
        faqRows.some((row, index) => {
          const style = getComputedStyle(row)
          return style.borderLeftWidth !== '0px' || style.borderRightWidth !== '0px' ||
            style.borderTopLeftRadius !== '0px' ||
            (index < faqRows.length - 1 && style.borderBottomWidth !== '1px')
        }))
      errors.push('faq-dividers')
  }
  const experience = sections.find(section => section.id === 'experience')
  if (experience && faq?.id === 'faq' && sections.at(-2) !== experience) errors.push('faq-order')
  if (!experience || !/An engineer first\b/i.test(experience.querySelector('h2')?.innerText || '')) {
    errors.push('missing-close')
  } else {
    const copy = experience.innerText.replace(/\s+/g,' ')
    if (!/20\+ years/i.test(copy) || !/selected work/i.test(copy) || !/fractional CTO/i.test(copy))
      errors.push('incomplete-close')
    for (const href of ['/portfolio','/fractional-cto']) {
      if (!visible(experience.querySelector('a[href="'+href+'"]'))) errors.push('closing-link:' + href)
    }
  }
  return errors
}"""


def challenge(page):
    # Keep the positive control independent of the current website's defects.
    page.goto('about:blank')
    page.set_content("""
      <main class="studio-home" style="background:white">
        <section style="background:#fffcf4"><p class="studio-label">Xaltris</p>
          <h1 style="line-height:1.2">AI-Native,<br>One-Person Software<br>Engineering Team.</h1>
        </section>
        <section id="why-xaltris"><p class="studio-label">Why Xaltris</p>
          <h2>Working together</h2><svg class="lucide-handshake"><circle r="10"/></svg></section>
        <div id="how-i-work"><div id="examples">
          <section id="engineering-engine" style="background:#fbf5e6"><p class="studio-label">O+AI</p>
            <div style="display:grid;grid-template-columns:2fr 3fr;gap:2rem;align-items:start">
              <div><h2>Engineering Engine</h2>
                <div><p>I built the Xaltris Engineering Engine to bring the two together. It gives the agents the business context and engineering standards I use in my own work.</p>
                  <p>We agree on what your software needs to do.</p>
                  <p>I use those criteria to check the work.</p></div>
              </div>
              <div><h3>OI Original Intelligence</h3><p>Engineering practices</p>
                <h3>AI Artificial Intelligence</h3><p>Agent execution</p>
                <figure><svg><circle r="10"/></svg></figure>
              </div>
            </div>
          </section>
        </div></div>
        <section id="experience"><p class="studio-label">Experience</p><h2>An engineer first.</h2>
          <p>20+ years of experience</p><a href="/portfolio">Selected work</a>
          <p>Hands-on fractional CTO</p><a href="/fractional-cto">Explore the fractional CTO role</a></section>
        <section id="faq" style="background:#fbf5e6"><p class="studio-label">Frequently asked questions</p>
          <div style="display:grid;grid-template-columns:2fr 3fr;gap:2rem">
            <h2 style="margin:0">Working with one engineer.</h2>
            <div style="border-block:1px solid #dfcf99">
              <details style="border-bottom:1px solid #dfcf99"><summary>Question</summary>Answer</details>
              <details><summary>Another question</summary>Another answer</details>
            </div>
          </div>
        </section>
      </main>
    """)
    baseline = page.evaluate(AUDIT)
    if baseline:
        raise RuntimeError(f'Unexpected control findings: {baseline}')
    print('Clean control passed')
    cases = {
        'background:engineering-engine': "engine.style.backgroundColor = '#eef4f8'",
        'background:why-xaltris': "why.style.backgroundColor = 'color-mix(in srgb, #d7ddd6 55%, white)'",
        'background:experience': "document.querySelector('#experience').style.background = '#fbf5e6'",
        'background:faq': "document.querySelector('#faq').style.background = 'white'",
        'above-eyebrow:why-xaltris': "why.querySelector('svg').style.transform = 'translateY(-200px)'",
        'above-eyebrow:engineering-engine': "engine.querySelector('h2 + div > p').style.transform = 'translateY(-200px)'",
        'eyebrow:why-xaltris': "why.querySelector('.studio-label').remove()",
        'diagram:why-xaltris': "why.querySelector('.lucide-handshake').remove()",
        'oi-regression': '''engine.querySelector('h3 + p').textContent = "I decide what’s worth building."''',
        'engine-label': "engine.querySelector('.studio-label').textContent = 'How I work'",
        'engine-fragments': "main.querySelector('#how-i-work').removeAttribute('id')",
        'engine-explanations': "engine.querySelector('figure').style.transform = 'translateY(-80px)'",
        'engine-bridge': "const bridge = engine.querySelector('h2 + div > p'); bridge.nextElementSibling.after(bridge)",
        'booking-story': "why.append('Booking failed after payment.')",
        'missing-close': "document.querySelector('#experience').remove()",
        'closing-link:/fractional-cto': """document.querySelector('#experience a[href="/fractional-cto"]').href = '/contact'""",
        'missing-faq': "document.querySelector('#faq').remove()",
        'faq-order': "engine.before(document.querySelector('#experience'))",
        'faq-layout': "document.querySelector('#faq h2').parentElement.style.gridTemplateColumns = '1fr'",
        'faq-dividers': "document.querySelector('#faq details').style.border = '1px solid #dfcf99'",
        'motion:why-xaltris': "why.querySelector('svg').animate([{opacity:1},{opacity:.5}], 10000)",
    }
    for expected, change in cases.items():
        actual = page.evaluate("""() => {
          const main = document.querySelector('main')
          const original = main.cloneNode(true)
          const why = main.querySelector('#why-xaltris')
          const engine = main.querySelector('#engineering-engine')
          try {
        """ + change + "\n return (" + AUDIT + ")() } finally { main.replaceWith(original) } }")
        if actual != [expected]:
            raise RuntimeError(f'{expected}: got {actual}')
        print('Detected', expected)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=3176)
    parser.add_argument('--challenge', action='store_true', help='Also exercise negative controls')
    args = parser.parse_args()
    origin = f'http://127.0.0.1:{args.port}'
    failures = set()
    with sync_playwright() as api:
        browser = api.chromium.launch()
        page = browser.new_page(service_workers='block', reduced_motion='no-preference')

        def local_only(route):
            url = urlsplit(route.request.url)
            if (route.request.url.startswith(origin + '/') and not url.path.startswith('/ingest')
                    and route.request.method == 'GET'):
                route.continue_()
            else:
                route.abort()

        page.route('**/*', local_only)
        response = page.goto(origin)
        if not response or response.status != 200:
            raise RuntimeError('Local homepage unavailable')
        for width in (1440, 768, 375, 320):
            page.set_viewport_size({'width': width, 'height': 900})
            page.evaluate('document.fonts.ready')
            findings = page.evaluate(AUDIT)
            print(width, findings)
            failures.update(findings)
        if args.challenge:
            page.set_viewport_size({'width': 1440, 'height': 900})
            challenge(page)
        browser.close()
    return 1 if failures else 0


if __name__ == '__main__':
    raise SystemExit(main())
