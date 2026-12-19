// Run on Next's production output before packaging. Never generate a second sitemap.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const directory = join('.next', 'server', 'app')
const text = file => readFileSync(join(directory, file), 'utf8')
const site = 'https://xaltris.com'
assert(text('robots.txt.body').includes('Sitemap: ' + site + '/sitemap.xml'))
const urls = [...text('sitemap.xml.body').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]))
const routes = new Set(urls.map(url => url.pathname))
assert.equal(routes.size, urls.length)
const essays = readdirSync('src/content/blog')
  .filter(file => file.endsWith('.mdx'))
  .map(file => '/blog/' + file.slice(0, -4))
assert.deepEqual(routes, new Set(['/', '/portfolio', '/about', '/blog', '/contact', '/fractional-cto', '/vibe-to-viable', '/for-good', ...essays]))
const pages = new Map()
const images = new Set()
for (const url of [...urls, new URL('/profile', site)]) {
  assert.equal(url.origin, site)
  const route = url.pathname
  const html = text(route === '/' ? 'index.html' : route.slice(1) + '.html')
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1]
  if (route === '/profile') {
    assert(html.includes('rel="canonical" href="' + site + '/profile"'))
    assert.equal(image, site + '/cards/profile.png')
  }
  assert(image?.startsWith(site + '/cards/'), 'Missing preview for ' + route)
  assert(!images.has(image), 'Duplicate preview for ' + route)
  images.add(image)
  const png = readFileSync(join(directory, new URL(image).pathname.slice(1) + '.body'))
  assert(png.subarray(1, 4).toString() === 'PNG' && png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, image)
  const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => new URL(match[1], url))
    .filter(link => link.origin === site).map(link => link.pathname)
  const retired = ['/how-i-help', '/case-studies']
  assert(!links.some(link => retired.some(path => link === path || link.startsWith(path + '/'))),
    'Retired link on ' + route)
  pages.set(route, links)
}
const reachable = new Set(['/'])
for (const route of reachable) {
  for (const link of pages.get(route) ?? []) reachable.add(link)
}
for (const route of routes) assert(reachable.has(route), 'Unreachable from home ' + route)
assert(!reachable.has('/profile'), 'Profile must remain a direct-share destination')
console.log('Verified sitemap, internal navigation and ' + images.size + ' production previews.')
