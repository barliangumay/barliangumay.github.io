// Turns the Vite build into one static HTML file per route, plus /cv, 404 and the sitemap.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pages, profile, render } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
// Preloaded so late web fonts do not re-wrap the header and shift the page.
const preload = (await readdir('dist/assets'))
  .filter((f) => /-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('')
const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)
const write = async (file, body) => { await mkdir(dirname(file), { recursive: true }); await writeFile(file, body) }
const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: profile.domain,
  image: `${profile.domain}/assets/portrait.jpg`, jobTitle: 'IT/OT Convergence Engineer',
  worksFor: { '@type': 'Organization', name: 'Siemens Energy' },
  alumniOf: ['Technische Universität Dresden', 'Universitas Gadjah Mada'].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
  sameAs: [profile.linkedin, profile.github],
}

function page(path, title, description, extra) {
  const url = profile.domain + (path === '/' ? '/' : path)
  const head = `${preload}
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${profile.domain}/assets/portrait.jpg" />
    ${extra ?? `<link rel="canonical" href="${url}" />
    <meta property="og:url" content="${url}" />`}`
  return template.replace('<!--head-->', () => head).replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`)
}

for (const { path, title, description } of pages) {
  const html = page(path, title, description)
  await write(`dist${path === '/' ? '/index' : path}.html`, path === '/' ? html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(person)}</script></head>`) : html)
}
await write('dist/404.html', page('/404', 'Page not found', 'Page not found', '<meta name="robots" content="noindex" />'))

// /cv is the original CV (../index.html, the single source) with a toolbar and A4 print rules added.
let cv = await readFile('../index.html', 'utf8')
const swap = (from, to) => { if (!cv.includes(from)) throw new Error(`CV source changed, missing: ${from}`); cv = cv.replaceAll(from, () => to) }
const both = (en, de) => `<span data-lang="en">${en}</span><span data-lang="de" style="display: none;">${de}</span>`
swap('https://barliangumay.github.io/src/photo.jpg', '/assets/portrait.jpg')
swap('https://barliangumay.github.io/src/', '/assets/')
swap('</head>', `<link rel="icon" href="/assets/favicon.ico"><link rel="canonical" href="${profile.domain}/cv">
<meta name="description" content="Original CV of ${profile.name}, in English and German.">
<style>
  .cv-bar { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; padding: 10px; background: #222; }
  .cv-bar a, .cv-bar button { font: inherit; font-size: 15px; color: #fff; background: none; border: 1px solid #888; padding: 7px 12px; cursor: pointer; text-decoration: none; }
  body { position: relative; }
  .language-toggle { top: 110px; left: 10px; }
  @media (min-width: 620px) { .language-toggle { top: 70px; } }
  @page { size: A4; margin: 12mm; }
  @media print {
    .cv-bar, .language-toggle { display: none; }
    body { background: #fff; font-size: 10.5pt; }
    .container { width: 100%; padding: 0; }
    .container-photo { background: none; padding: 0; }
    .circle-frame { width: 35mm; height: 35mm; }
    .qr-code { right: 0; }
    a { color: inherit; }
    .ul li, .education-item, .skill-item { break-inside: avoid; }
    h2, h3 { break-after: avoid; }
  }
</style>
</head>`)
swap('<body>', `<body>
<nav class="cv-bar" aria-label="CV">
  <a href="/">${both('Back to Interactive Portfolio', 'Zurück zum interaktiven Portfolio')}</a>
  <button type="button" onclick="window.print()">${both('Download CV (Save as PDF)', 'Lebenslauf herunterladen (als PDF speichern)')}</button>
</nav>`)
swap('localStorage.setItem("selectedLanguage", lang);', 'localStorage.setItem("selectedLanguage", lang);\n            document.documentElement.lang = lang;')
await write('dist/cv.html', cv)

await write('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages.map((p) => p.path), '/cv'].map((p) => `  <url><loc>${profile.domain}${p}</loc></url>`).join('\n')}
</urlset>
`)
await rm('dist-ssr', { recursive: true })
