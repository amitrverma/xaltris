import { cardUrl } from '../../lib/site-metadata'
import { selectedWork } from '../../lib/products'

const profile = {
  path: '/profile',
  title: 'Amit Verma · AI-Native, One-Person Software Engineering Team',
  description: 'Amit Verma designs, builds, deploys and maintains software independently.',
  socialTitle: 'Amit Verma · Software engineer',
}

export const profileDocument = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#638475">
  <title>Amit Verma · AI-Native, One-Person Software Engineering Team | Xaltris</title>
  <meta name="description" content="${profile.description}">
  <link rel="canonical" href="https://xaltris.com/profile">
  <meta property="og:site_name" content="Xaltris">
  <meta property="og:image:type" content="image/png">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://xaltris.com/profile">
  <meta property="og:title" content="${profile.title}">
  <meta property="og:description" content="${profile.description}">
  <meta property="og:image" content="${cardUrl(profile.path)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${profile.socialTitle} — Xaltris">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${profile.title}">
  <meta name="twitter:description" content="${profile.description}">
  <meta name="twitter:image" content="${cardUrl(profile.path)}">
  <meta name="twitter:image:alt" content="${profile.socialTitle} — Xaltris">
  <link rel="icon" href="/profile-assets/logo.webp" type="image/webp">
  <link rel="preload" href="/profile-assets/montserrat-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/profile-assets/profile.css">
  <script src="/profile-assets/profile.js" defer></script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-C5YDN2R0Q9"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-C5YDN2R0Q9');</script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="masthead wrap">
    <a class="logo" href="/" aria-label="Xaltris home" data-action="website_header"><img src="/profile-assets/logo.webp" alt="Xaltris Technologies" width="130" height="59"></a>
    <a class="header-link" href="#contact" data-action="contact_header">Let’s talk <span aria-hidden="true">↗</span></a>
  </header>

  <main id="main">
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-content">
        <p class="eyebrow">XALTRIS TECHNOLOGIES</p>
        <h1 id="hero-title">AI-Native, One-Person Software Engineering Team.</h1>
        <p class="hero-lead">I design, build, deploy and maintain software — independently.</p>
        <p class="hero-copy">I’m Amit Verma, a former Head of Engineering. I’ve spent over 20 years building software, from enterprise platforms at BNY Mellon and Capita to first products for early-stage businesses. At Xaltris, you work directly with me through release.</p>
        <div class="hero-actions"><a class="button primary" href="#contact" data-action="contact_hero">Talk to Amit <span aria-hidden="true">↗</span></a><a class="text-link" href="/#engineering-engine" data-action="services">How I work <span aria-hidden="true">→</span></a><a class="text-link" href="/profile-assets/xaltris-profile.pdf" download="Xaltris-Profile.pdf" data-action="profile_download">Download profile (PDF) ↓</a></div>
      </div>
      <aside class="founder" aria-label="Meet Amit Verma">
        <div class="founder-image"><img src="/profile-assets/amit-verma.webp" alt="Amit Verma, software engineer" width="640" height="800" fetchpriority="high"><div class="founder-label"><p>Work directly with</p><h2>Amit Verma</h2><span>Software engineer</span></div></div>
        <a href="https://www.linkedin.com/in/amitrverma/" class="founder-link" data-action="linkedin">linkedin.com/in/amitrverma <span aria-hidden="true">↗</span></a>
        <p class="founder-note">NIT Warangal · IIM Calcutta</p>
      </aside>
    </section>

    <section class="ownership ownership-bridge wrap" aria-labelledby="ownership-title">
      <div><p class="eyebrow">How I work</p><h2 id="ownership-title">The Xaltris Engineering Engine.</h2></div>
      <div class="ownership-copy"><p>We agree on what your software must do, what could go wrong and how we’ll test it. Those decisions stay with your project.</p><p>I combine my engineering experience and practices with AI agents that can design, code and test in parallel. The Engineering OS guides how I work. The Kit provides reusable checks. I review the code and the evidence and decide what’s ready to ship.</p><p><a class="text-link" href="/#engineering-engine">Explore the Engineering Engine →</a></p></div>
    </section>
    <section class="engagements wrap" id="ways-to-work" aria-labelledby="engagements-title">
      <div class="engagements-heading"><p class="eyebrow">Software engineering</p><h2 id="engagements-title">What do you need built?</h2><p>I can take responsibility for a complete product or a specific change to a system you already use.</p></div>
      <div class="engagement-grid">
        <article class="engagement"><p class="engagement-number">01 · Build</p><h3>New software</h3><p>I turn an idea or a business process into a product or internal tool. You try a working version early.</p><a class="text-link" href="/portfolio#startup-ai-work" data-action="product_build">Client work →</a></article>
        <article class="engagement"><p class="engagement-number">02 · Improve</p><h3>Existing systems</h3><p>I can finish an application, repair a workflow or connect systems. We agree on the scope after reviewing the code.</p><a class="text-link" href="/vibe-to-viable" data-action="evolve">AI-built prototypes →</a></article>
        <article class="engagement"><p class="engagement-number">03 · After launch</p><h3>Support or handover</h3><p>For software I build, we can agree on ongoing support. I can also document the system and help your team take over.</p><a class="text-link" href="/#faq" data-action="operate">Working together →</a></article>
      </div>
    </section>

    <section class="work-section wrap" id="work" aria-labelledby="work-title">
      <div class="section-heading"><div><p class="eyebrow">Selected work</p><h2 id="work-title">Products and <em>platforms.</em></h2></div><p>Three client engagements, a Vibe to Viable project, an independent product and an MVP.</p></div>
      ${selectedWork.map((product, i) => `<article class="case"><div class="case-number">0${i + 1} <span>${product.kind}</span></div><div class="case-layout"><div><h3>${product.title}</h3><p class="case-promise">${product.context}</p></div><div class="case-body"><p>${product.summary}</p><a class="text-link" href="/case-studies/${product.id}" data-action="${product.id}_case">Read the ${product.title} case study →</a></div></div></article>`).join('')}
      <a class="text-link" href="/portfolio">Full portfolio and enterprise experience →</a>
    </section>

    <section class="rescue wrap" aria-labelledby="specialist-title">
      <p class="eyebrow">Working together</p>
      <div class="rescue-layout"><h2 id="specialist-title">Already have a starting point?</h2>
        <div><p>Prepare an AI-built prototype for production.</p><a class="text-link" href="/vibe-to-viable" data-action="vibe_to_viable">Vibe to Viable ↗</a>
        <p>If you already have developers, I can join your team part-time as a hands-on CTO. I write code alongside your engineers, review designs and guide releases.</p><a class="text-link" href="/fractional-cto" data-action="fractional_cto">Fractional CTO ↗</a></div>
      </div>
    </section>

    <section class="contact-section" id="contact" aria-labelledby="contact-title"><div class="wrap contact"><div><p class="eyebrow">Start with a conversation</p><h2 id="contact-title">Let’s talk about <em>your software.</em></h2><p>Tell me what you want to build or change.</p><div class="contact-actions"><a class="button primary" href="mailto:hello@xaltris.com" data-action="email">Email Amit <span aria-hidden="true">↗</span></a><a class="button outline" href="https://wa.me/918551915656?text=Hi%20Amit%2C%20I%20saw%20your%20Xaltris%20profile.%20I%27d%20like%20to%20discuss%20where%20I%20need%20technology%20support." data-action="whatsapp">Message on WhatsApp <span aria-hidden="true">↗</span></a></div><a class="email-address" href="mailto:hello@xaltris.com" data-action="email_address">hello@xaltris.com</a></div><aside class="takeaway"><span class="document-symbol" aria-hidden="true">↧</span><h3>Prefer something to keep?</h3><p>Download the overview that best fits the conversation.</p><div class="download-options"><div><a class="text-link" href="/profile-assets/xaltris-profile.pdf" download="Xaltris-Profile.pdf" data-action="profile_download">Download the profile <span aria-hidden="true">↓</span></a><span class="download-meta">PDF</span></div><div><a class="text-link" href="/profile-assets/xaltris-fractional-cto-service.pdf" download="Xaltris-Fractional-CTO-Service.pdf" data-action="fractional_cto_download">Fractional CTO service <span aria-hidden="true">↓</span></a><span class="download-meta">PDF</span></div></div></aside></div></section>
  </main>

  <footer class="wrap footer"><div><strong>Xaltris Technologies</strong><span>Amit Verma</span></div><nav aria-label="More about Xaltris"><a href="/" data-action="website_footer">xaltris.com ↗</a><a href="https://www.linkedin.com/in/amitrverma/" data-action="linkedin_footer">LinkedIn ↗</a><a href="/privacy">Privacy</a></nav><small>© 2026 Xaltris Technologies</small></footer>
  <nav class="mobile-contact" aria-label="Quick contact"><span>Have a software project?</span><a href="#contact" data-action="contact_sticky">Talk to Amit <span aria-hidden="true">↗</span></a></nav>
</body>
</html>
`
