// Browser checks against dist/, served the way Cloudflare Pages serves clean URLs.
import assert from 'node:assert/strict'
import { readFile, mkdir } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import AxeBuilder from '@axe-core/playwright'
import { chromium } from 'playwright'

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' }
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://x').pathname
  const file = path === '/' ? '/index.html' : extname(path) ? path : `${path}.html`
  try {
    const body = await readFile(join('dist', file))
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(body)
  } catch {
    res.writeHead(404, { 'content-type': types['.html'] }).end(await readFile('dist/404.html'))
  }
})
await new Promise((ok) => server.listen(Number(process.env.PORT ?? 0), ok))
const base = `http://localhost:${server.address().port}`

const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const routes = [...sitemap.matchAll(/<loc>https:\/\/barliangumay\.com([^<]*)<\/loc>/g)].map((m) => m[1])
const shots = process.env.SHOTS
if (shots) await mkdir(shots, { recursive: true })

const browser = await chromium.launch()
const failures = []
const links = new Set()
const check = (ok, message) => { if (!ok) failures.push(message) }

// One browser context per device, all devices at once.
await Promise.all([['desktop', { width: 1440, height: 900 }], ['tablet', { width: 820, height: 1180 }], ['mobile', { width: 360, height: 740 }]].map(async ([device, viewport]) => {
  for (const route of routes) {
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce' })
    const page = await context.newPage()
    page.on('console', (m) => m.type() === 'error' && failures.push(`${device} ${route} console: ${m.text()}`))
    page.on('pageerror', (e) => failures.push(`${device} ${route} error: ${e.message}`))
    const res = await page.goto(base + route, { waitUntil: 'networkidle' })
    check(res.status() === 200, `${route} status ${res.status()}`)
    for (const lang of ['en', 'de']) {
      if (lang === 'de') await page.getByRole('button', { name: route === '/cv' ? 'Deutsch' : 'DE', exact: true }).click()
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      check(overflow <= 0, `${device} ${route} ${lang}: overflows by ${overflow}px`)
      // The CV is preserved as written, so its own markup is not held to axe.
      if (route !== '/cv') {
        const { violations } = await new AxeBuilder({ page }).analyze()
        for (const v of violations) failures.push(`${device} ${route} ${lang} axe ${v.id}: ${v.nodes.length}x ${v.nodes[0].target}`)
      }
      if (shots) await page.screenshot({ path: `${shots}/${device}${route.replaceAll('/', '_') || '_'}-${lang}.png`, fullPage: true })
    }
    for (const href of await page.locator('a[href]').evaluateAll((a) => a.map((x) => x.getAttribute('href')))) links.add(href)
    await context.close()
  }
}))

// Same home page with animation on: the rotor loop must run without errors.
const moving = await browser.newPage()
moving.on('console', (m) => m.type() === 'error' && failures.push(`motion console: ${m.text()}`))
moving.on('pageerror', (e) => failures.push(`motion error: ${e.message}`))
await moving.goto(base, { waitUntil: 'networkidle' })
const frame = async () => (await moving.screenshot({ clip: { x: 640, y: 80, width: 640, height: 640 } })).toString('base64')
await moving.waitForTimeout(3500)
const first = await frame()
await moving.waitForTimeout(600)
check(first !== (await frame()), 'scene does not animate')
if (shots) await moving.screenshot({ path: `${shots}/motion.png` })
for (const id of ['machine', 'sensors', 'connectivity', 'data', 'twin', 'ai']) {
  await moving.evaluate((s) => document.getElementById(`stage-${s}`).scrollIntoView({ block: 'center', behavior: 'instant' }), id)
  await moving.waitForTimeout(shots ? 3000 : 300)
  check(await moving.locator(`a[href="#stage-${id}"][aria-current="step"]`).count() === 1, `stage ${id} not marked current`)
  if (shots) await moving.screenshot({ path: `${shots}/stage-${id}.png` })
}
await moving.close()

// Internal links resolve, and hash links point at an element that exists.
const page = await browser.newPage()
for (const href of links) {
  if (!href.startsWith('/') && !href.startsWith('#')) continue
  if (href.startsWith('/dashboard')) continue // served by the existing server, not by this build
  const url = new URL(href, `${base}/`)
  const res = await page.goto(url.href)
  if (res) check(res.status() === 200, `broken link ${href}`)
  if (url.hash) check(await page.locator(url.hash).count() === 1, `missing anchor ${href}`)
}

// Behaviour: language persists into the CV, stage selection, filter, CV navigation.
await page.goto(base)
await page.evaluate(() => localStorage.clear())
await page.reload({ waitUntil: 'networkidle' })
await page.getByRole('button', { name: 'DE', exact: true }).click()
await page.getByRole('link', { name: 'Original-Lebenslauf ansehen' }).first().click()
await page.waitForURL(`${base}/cv`)
assert.equal(await page.locator('h2[data-lang="de"]').first().isVisible(), true, 'CV keeps German')
assert.equal(await page.locator('h2[data-lang="en"]').first().isVisible(), false)
await page.getByRole('link', { name: 'Zurück zum interaktiven Portfolio' }).click()
await page.waitForURL(`${base}/`)
await page.getByRole('button', { name: 'EN', exact: true }).click()
await page.getByRole('button', { name: 'Industrial connectivity' }).click()
assert.equal(await page.locator('#expertise tbody').count(), 1, 'filter shows one group')
assert.ok(await page.locator('.graph .skill.off').count() > 0, 'filter dims the graph')
await page.getByRole('button', { name: /^Maxxtec/ }).click()
assert.ok(await page.locator('.graph .edge.hot').count() >= 9, 'Maxxtec is connected')
assert.equal((await page.goto(`${base}/nope`)).status(), 404)

if (shots) {
  await page.goto(`${base}/cv`)
  await page.pdf({ path: `${shots}/cv.pdf`, preferCSSPageSize: true, printBackground: true })
}

// /dashboard proxy: refuses without an origin, otherwise forwards path and method to it.
const { onRequest } = await import('../functions/dashboard/[[path]].js')
const request = new Request('https://site.example/projects')
assert.equal(onRequest({ request, env: {} }).status, 503)
assert.equal((await onRequest({ request, env: { DASHBOARD_ORIGIN: base } })).status, 200)

await browser.close()
server.close()
if (failures.length) { console.error([...new Set(failures)].join('\n')); process.exit(1) }
console.log(`OK: ${routes.length} routes, 3 viewports, 2 languages, ${links.size} links`)
