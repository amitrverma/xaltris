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
  const chapters = [...main.children].filter(node => visible(node) && node.matches('section, #how-i-work'))
  const chapterOrder = ['', 'new-software', 'how-i-work', 'why-xaltris', 'experience', 'faq', 'lets-talk']
  const method = chapters.find(chapter => chapter.id === 'how-i-work')
  const methodOrder = ['engineering-engine']
  const surfaces = {
    hero: 'rgb(255, 252, 244)',
    'engineering-engine': 'rgb(251, 245, 230)',
    'experience': 'rgb(251, 245, 230)',
    'lets-talk': 'rgb(251, 245, 230)',
  }
  if (chapters.map(chapter => chapter.id).join('|') !== chapterOrder.join('|')) errors.push('section-order')
  if (method && [...method.querySelectorAll('section')].filter(visible).map(section => section.id).join('|') !== methodOrder.join('|'))
    errors.push('method-order')
  if (!visible(main.querySelector('#new-software a[href="/about#working"]'))) errors.push('new-software-link')
  if (!visible(main.querySelector('#lets-talk a[href="/contact"]'))) errors.push('contact-invitation')
  const why = main.querySelector('#why-xaltris')
  const whyHeadings = [...(why?.querySelectorAll('h3') ?? [])].filter(visible)
  if (whyHeadings.map(node => node.textContent.trim()).join('|') !==
      'Three sources of engineering productivity|Beyond engineering productivity')
    errors.push('why-xaltris-order')
  else {
    const wide = matchMedia('(min-width: 64rem)').matches
    const lead = why.querySelector('h2')?.parentElement.getBoundingClientRect()
    const supporting = whyHeadings[0].parentElement.getBoundingClientRect()
    if (!lead || (wide ? lead.right > supporting.left + 1 || Math.abs(lead.top - supporting.top) > 1 :
      lead.bottom > supporting.top + 1)) errors.push('why-xaltris-layout')
  }
  const firstTimeRight = main.querySelector('details#first-time-right')
  const summary = firstTimeRight?.querySelector('summary')
  const productivity = whyHeadings.find(heading => heading.textContent.trim() === 'Three sources of engineering productivity')
  const benefits = whyHeadings.find(heading => heading.textContent.trim() === 'Beyond engineering productivity')
  if (!visible(summary) || summary.textContent.trim() !== 'First Time Right!' ||
      !why?.contains(firstTimeRight) ||
      !(productivity?.compareDocumentPosition(firstTimeRight) & Node.DOCUMENT_POSITION_FOLLOWING) ||
      !(benefits?.compareDocumentPosition(firstTimeRight) & Node.DOCUMENT_POSITION_PRECEDING))
    errors.push('first-time-right-placement')
  if (firstTimeRight?.open) errors.push('first-time-right-default')
  if (firstTimeRight && getComputedStyle(firstTimeRight).backgroundColor !== 'rgb(255, 255, 255)')
    errors.push('background:first-time-right')
  const comparison = firstTimeRight?.querySelector('figure')
  if (!comparison?.querySelector('svg')) errors.push('diagram:first-time-right')
  const paths = [...(comparison?.querySelectorAll('ol') ?? [])].map(list =>
    [...list.querySelectorAll('li')].map(step => step.textContent.trim()).join('|'))
  if (paths.join(';') !== 'Design and build|Discover an avoidable omission|Revisit design and code;Design and build|Learn through testing and use|Refine and extend software')
    errors.push('iteration-paths')
  if (!visible(why?.querySelector('a[href="/portfolio#startup-ai-work"]'))) errors.push('client-work-link')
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
    if (name === 'engineering-engine' && ![...s.querySelectorAll('figure svg')].some(visible)) errors.push('diagram:' + name)
    if (['why-xaltris','engineering-engine'].includes(name) &&
        (s.getAnimations({subtree:true}).length || s.querySelector('button[aria-label*="animation" i]')))
      errors.push('motion:' + name)
  }
  if (/decid\w* what[’']s worth building/i.test(text)) errors.push('oi-regression')
  const engine = main.querySelector('#engineering-engine')
  if (engine) {
    if (engine.querySelector('.studio-label')?.textContent.trim() !== 'How do I do it?')
      errors.push('engine-label')
    if (['how-i-work', 'examples'].some(id => !main.querySelector('div#' + id)?.contains(engine)))
      errors.push('engine-fragments')

    const figure = engine.querySelector('figure')
    const oi = engine.querySelector('details#original-intelligence')
    const oiSummary = oi?.querySelector('summary')
    if (!visible(oiSummary) || oiSummary.textContent.trim() !== 'What is OI, by the way?' ||
        !(figure?.compareDocumentPosition(oi) & Node.DOCUMENT_POSITION_FOLLOWING))
      errors.push('oi-placement')
    if (oi?.open) errors.push('oi-default')
    if (oi && !['rgba(0, 0, 0, 0)', getComputedStyle(engine).backgroundColor].includes(getComputedStyle(oi).backgroundColor))
      errors.push('background:original-intelligence')
    if ([...engine.querySelectorAll('h3')].some(heading => visible(heading) && !figure?.contains(heading) && !oi?.contains(heading)))
      errors.push('engine-explanations')
    const bridge = [...engine.querySelectorAll('p')].find(p => p.textContent.trim() ===
      'I have built the Xaltris Engineering Engine to bring the two together. It combines my engineering practices, tools and methods of verification with the knowledge and context of your business.')
    const figureBox = figure?.getBoundingClientRect()
    const proseBox = bridge?.parentElement.getBoundingClientRect()
    const wide = matchMedia('(min-width: 64rem)').matches
    const intro = bridge?.previousElementSibling
    const conclusion = bridge?.nextElementSibling
    if (!intro?.textContent.trim().startsWith('What makes it possible for me to operate as a one-person engineering team') ||
        !conclusion?.textContent.trim().startsWith('AI extends what I can execute independently') ||
        (figureBox && proseBox && (wide
          ? proseBox.right > figureBox.left + 1
          : proseBox.bottom > figureBox.top + 1)))
      errors.push('engine-bridge')
  }
  if (/\brebook\w*\b|\bbooking\b.{0,120}\bpayment\b|\bpayment\b.{0,120}\bbooking\b/i.test(text))
    errors.push('booking-story')
  const faq = sections.find(section => section.id === 'faq')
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
  if (!experience || experience.querySelector('h2')?.textContent.trim() !== 'Business needs turned into working software.') {
    errors.push('missing-close')
  } else {
    const copy = [...experience.querySelectorAll('p:not(.studio-label)')].filter(visible)
    if (copy.length !== 2 || experience.querySelector('ul')) errors.push('portfolio-introduction')
    if (!visible(experience.querySelector('a[href="/portfolio"]'))) errors.push('closing-link:/portfolio')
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
        <section id="new-software"><p class="studio-label">What do I do?</p>
          <h2>I turn business needs into working software.</h2><a href="/about#working">See other ways I can help</a></section>
        <div id="how-i-work"><div id="examples">
          <section id="engineering-engine" style="background:#fbf5e6"><p class="studio-label">How do I do it?</p>
            <div style="display:grid;grid-template-columns:2fr 3fr;gap:2rem;align-items:start">
              <div><h2>Powered by AI. Shaped by OI.</h2>
                <div><p>What makes it possible for me to operate as a one-person engineering team is the combination of experience and AI capacity.</p>
                  <p>I have built the Xaltris Engineering Engine to bring the two together. It combines my engineering practices, tools and methods of verification with the knowledge and context of your business.</p>
                  <p>AI extends what I can execute independently.</p></div>
              </div>
              <div><figure><svg><circle r="10"/></svg></figure></div>
            </div>
            <details id="original-intelligence">
              <summary>What is OI, by the way?</summary>
              <h3>Cross-functional engineering thinking</h3>
            </details>
          </section>
        </div></div>
        <section id="why-xaltris"><p class="studio-label">Why Xaltris</p>
          <div style="display:grid;grid-template-columns:2fr 3fr;gap:2rem;align-items:start">
            <div><h2 style="margin:0">What does it mean to you?</h2></div>
            <div><h3>Three sources of engineering productivity</h3></div>
          </div>
          <details id="first-time-right" style="background:white">
              <summary>First Time Right!</summary>
              <figure>
                <figcaption>Not all iteration is the same.</figcaption>
                <svg><circle r="10"/></svg>
                <ol><li>Design and build</li><li>Discover an avoidable omission</li><li>Revisit design and code</li></ol>
                <ol><li>Design and build</li><li>Learn through testing and use</li><li>Refine and extend software</li></ol>
              </figure>
          </details>
          <h3>Beyond engineering productivity</h3><a href="/portfolio#startup-ai-work">See client work</a>
        </section>
        <section id="experience" style="background:#fbf5e6"><p class="studio-label">Where have I done it?</p><h2>Business needs turned into working software.</h2>
          <p>My work spans enterprise applications, digital marketplaces, AI-enabled products, learning platforms and business process automation.</p>
          <p>Explore a selection of software I have built, the business problems it addresses and the engineering thinking behind it.</p>
          <a href="/portfolio">Explore my work</a>
        </section>
        <section id="faq"><p class="studio-label">Frequently asked questions</p>
          <div style="display:grid;grid-template-columns:2fr 3fr;gap:2rem">
            <h2 style="margin:0">Working with one engineer.</h2>
            <div style="border-block:1px solid #dfcf99">
              <details style="border-bottom:1px solid #dfcf99"><summary>Question</summary>Answer</details>
              <details><summary>Another question</summary>Another answer</details>
            </div>
          </div>
        </section>
        <section id="lets-talk" style="background:#fbf5e6"><p class="studio-label">Start a conversation</p>
          <h2>Let’s talk about your software.</h2><a href="/contact">Talk to Amit</a></section>
      </main>
    """)
    baseline = page.evaluate(AUDIT)
    if baseline:
        raise RuntimeError(f'Unexpected control findings: {baseline}')
    print('Clean control passed')
    cases = {
        'section-order': "document.querySelector('#how-i-work').before(why)",
        'method-order, engine-fragments': "main.querySelector('#how-i-work').after(main.querySelector('#examples'))",
        'oi-placement': "engine.after(engine.querySelector('#original-intelligence'))",
        'oi-default': "engine.querySelector('#original-intelligence').open = true",
        'background:original-intelligence': "engine.querySelector('#original-intelligence').style.background = 'white'",
        'why-xaltris-order, first-time-right-placement': "why.querySelector('h3').before(why.querySelector(':scope > h3'))",
        'why-xaltris-layout': "why.querySelector('h2').parentElement.parentElement.style.gridTemplateColumns = '1fr'",
        'first-time-right-placement': "firstTimeRight.previousElementSibling.before(firstTimeRight)",
        'first-time-right-default': "firstTimeRight.open = true",
        'background:first-time-right': "firstTimeRight.style.background = '#fbf5e6'",
        'iteration-paths': "firstTimeRight.querySelector('ol li:last-child').remove()",
        'client-work-link': "why.querySelector('a').href = '/portfolio'",
        'new-software-link': "document.querySelector('#new-software a').href = '/about'",
        'background:new-software': "document.querySelector('#new-software').style.background = '#fbf5e6'",
        'background:engineering-engine': "engine.style.backgroundColor = '#eef4f8'",
        'background:why-xaltris': "why.style.backgroundColor = 'color-mix(in srgb, #d7ddd6 55%, white)'",
        'background:experience': "document.querySelector('#experience').style.background = 'white'",
        'background:faq': "document.querySelector('#faq').style.background = '#fbf5e6'",
        'above-eyebrow:why-xaltris': "why.querySelector('h3').style.transform = 'translateY(-500px)'",
        'above-eyebrow:engineering-engine': "engine.querySelector('h2 + div > p').style.transform = 'translateY(-200px)'",
        'eyebrow:why-xaltris': "why.querySelector('.studio-label').remove()",
        'diagram:first-time-right': "firstTimeRight.querySelector('figure svg').remove()",
        'oi-regression': '''engine.querySelector('figure').append("I decide what’s worth building.")''',
        'engine-label': "engine.querySelector('.studio-label').textContent = 'How I work'",
        'engine-fragments': "main.querySelector('#examples').removeAttribute('id')",
        'engine-explanations': """engine.querySelector('figure').insertAdjacentHTML('beforebegin', '<h3>OI Original Intelligence</h3>')""",
        'engine-bridge': "const bridge = engine.querySelector('h2 + div > p'); bridge.nextElementSibling.after(bridge)",
        'booking-story': "why.append('Booking failed after payment.')",
        'section-order, missing-close': "document.querySelector('#experience').remove()",
        'portfolio-introduction': "document.querySelector('#experience p:not(.studio-label)').remove()",
        'closing-link:/portfolio': """document.querySelector('#experience a[href="/portfolio"]').href = '/contact'""",
        'section-order, missing-faq': "document.querySelector('#faq').remove()",
        'contact-invitation': "document.querySelector('#lets-talk a').href = '/about'",
        'faq-layout': "document.querySelector('#faq h2').parentElement.style.gridTemplateColumns = '1fr'",
        'faq-dividers': "document.querySelector('#faq details').style.border = '1px solid #dfcf99'",
        'motion:why-xaltris': "firstTimeRight.querySelector('summary').animate([{opacity:1},{opacity:.5}], 10000)",
    }
    for expected, change in cases.items():
        actual = page.evaluate("""() => {
          const main = document.querySelector('main')
          const original = main.cloneNode(true)
          const why = main.querySelector('#why-xaltris')
          const engine = main.querySelector('#engineering-engine')
          const firstTimeRight = main.querySelector('#first-time-right')
          try {
        """ + change + "\n return (" + AUDIT + ")() } finally { main.replaceWith(original) } }")
        if actual != expected.split(', '):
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
