import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { load } from 'cheerio'
import sharp from 'sharp'

const output = path.resolve('dist')
const site = 'https://zime.ng'
const origin = 'https://zimengxiong.com'
const person = origin + '/#person'
const website = origin + '/#website'
const indexNowKey = '3c9e7a1f5b2d8e4a6c0f9b3d7e1a5c8f'
const urls = []
const processed = new Map()
const widths = [320, 640, 960, 1280, 1920]
const persist = process.argv.includes('--save-images')
const cacheDir = 'images/generated'
const manifestFile = cacheDir + '/manifest.json'
const encoding = { version: 1, widths, maxWidth: 2560, quality: 82, sharp: sharp.versions.sharp, vips: sharp.versions.vips, webp: sharp.versions.webp }
let manifest = {}
try {
  manifest = JSON.parse(await readFile(manifestFile, 'utf8'))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
let encoded = 0
const pages = []
const assets = new Set()

const passthroughDirs = new Set(['makerportfolio', 'cornell-portfolio'])
const analytics = '<script defer src="https://analytics.alpacawebservices.com/s.js" data-website-id="f6a81d49-dc5e-4d86-bc47-6bc9b20ac5b0"></script>'
const cornellAnalytics = '<script defer src="https://analytics.alpacawebservices.com/s.js" data-website-id="ada076d5-e382-4e21-8e99-be785b3d944a"></script>'
const collegeAnalytics = '<script defer src="https://analytics.alpacawebservices.com/s.js" data-website-id="a9904a6b-0bab-4c22-9cff-bc4664b44d63"></script>'
const collegePages = {
  'college-links': 'cornell',
  collegelinks: 'cmu',
  'college-references': 'caltech',
  collegereferences: 'penn',
  'additional-links': 'stanford',
  'college-refs': 'legacy'
}

const noindexMeta = '<meta name="robots" content="noindex, nofollow, noarchive">'

function addNoIndex(html) {
  if (/name="robots"/i.test(html)) return html
  if (html.includes('<meta charset="utf-8">')) return html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + noindexMeta)
  if (html.includes('<head>')) return html.replace('<head>', '<head>\n' + noindexMeta)
  return noindexMeta + '\n' + html
}

function addTracker(html, tag) {
  if (html.includes('analytics.alpacawebservices.com/s.js')) return html
  if (html.includes('</head>')) return html.replace('</head>', tag + '\n</head>')
  if (html.includes('<script type="module"')) return html.replace('<script type="module"', tag + '\n<script type="module"')
  if (html.includes('</html>')) return html.replace('</html>', tag + '\n</html>')
  return html + '\n' + tag
}

async function injectAnalytics(dir, tag = analytics) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      await injectAnalytics(file, tag)
    } else if (entry.isFile() && file.endsWith('.html')) {
      const html = await readFile(file, 'utf8')
      const next = addNoIndex(addTracker(html, tag))
      if (next !== html) await writeFile(file, next)
    }
  }
}

async function mirrorEngineeringPortfolio(srcDir, dstDir) {
  await mkdir(dstDir, { recursive: true })
  for (const entry of await readdir(srcDir, { withFileTypes: true })) {
    if (entry.name === 'assets') continue
    const src = path.join(srcDir, entry.name)
    const dst = path.join(dstDir, entry.name)
    if (entry.isDirectory()) {
      await mirrorEngineeringPortfolio(src, dst)
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      let html = await readFile(src, 'utf8')
      html = html
        .replace(/href="\/makerportfolio\/(?!assets\/)/g, 'href="/cornell-portfolio/engineering/')
        .replace('<title>Maker Portfolio</title>', '<title>Engineering Portfolio</title>')
        .replace('<h1>Maker Portfolio</h1>', '<h1>Engineering Portfolio</h1>')
        .replace('← Maker Portfolio', '← Engineering Portfolio')
        .replace('<a id="more" href="/things/">More projects</a>', '<a id="more" href="/cornell-portfolio/art/">Art portfolio</a>')
      html = addNoIndex(addTracker(html, cornellAnalytics))
      await writeFile(dst, html)
    }
  }
}

async function mirrorCollegeMaker(srcDir, dstDir, slug) {
  await mkdir(dstDir, { recursive: true })
  for (const entry of await readdir(srcDir, { withFileTypes: true })) {
    if (entry.name === 'assets') continue
    const src = path.join(srcDir, entry.name)
    const dst = path.join(dstDir, entry.name)
    if (entry.isDirectory()) {
      await mirrorCollegeMaker(src, dst, slug)
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      let html = await readFile(src, 'utf8')
      html = html
        .replace(/href="\/makerportfolio\/(?!assets\/)/g, `href="/${slug}/maker/`)
        .replace('<a id="name" href="/">Zimeng Xiong</a>', `<a id="name" href="/${slug}">Zimeng Xiong</a>`)
        .replace('<a id="more" href="/things/">More projects</a>', `<a id="more" href="/${slug}/art/">Art portfolio</a>`)
      html = addNoIndex(addTracker(html, collegeAnalytics))
      await writeFile(dst, html)
    }
  }
}

async function mirrorCollegeArt(dstDir, slug) {
  await mkdir(dstDir, { recursive: true })
  let html = await readFile('cornell-portfolio/art/index.html', 'utf8')
  html = html
    .replace('<base href="/cornell-portfolio/art/">\n', '')
    .replace('<a id="back" href="/cornell-portfolio/">← Cornell Portfolio</a>', `<a id="back" href="/${slug}">← Back to links</a>`)
    .replace('<script type="module" src="main.js"></script>', '<script type="module" src="/cornell-portfolio/art/main.js"></script>')
  html = addNoIndex(addTracker(html, collegeAnalytics))
  await writeFile(path.join(dstDir, 'index.html'), html)
}

async function buildCollegePages() {
  const html = addTracker(await readFile('college-links/index.html', 'utf8'), collegeAnalytics)
  for (const [slug, school] of Object.entries(collegePages)) {
    const dir = path.join(output, slug)
    await mkdir(dir, { recursive: true })
    await writeFile(path.join(dir, 'index.html'), html.replaceAll('{{school}}', school).replaceAll('{{slug}}', slug))
    await mirrorCollegeMaker('makerportfolio', path.join(dir, 'maker'), slug)
    await mirrorCollegeArt(path.join(dir, 'art'), slug)
  }
}

async function copySite(dir = '') {
  for (const entry of await readdir(dir || '.', { withFileTypes: true })) {
    if (entry.name.startsWith('.') || ['node_modules', 'dist'].includes(entry.name)) continue
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!dir && entry.name === 'college-links') continue
      if (!dir && passthroughDirs.has(entry.name)) {
        const dest = path.join(output, file)
        await cp(file, dest, { recursive: true })
        await injectAnalytics(dest, entry.name === 'cornell-portfolio' ? cornellAnalytics : analytics)
        continue
      }
      await copySite(file)
    } else if (entry.isFile() && /\.(html|css|js|txt|png|jpe?g|gif|webp|avif|svg|ico|mp4|webm|woff2?|pdf|xml)$/i.test(file)) {
      await mkdir(path.join(output, dir), { recursive: true })
      await cp(file, path.join(output, file))
      assets.add(file)
      if (file.endsWith('.html')) pages.push(file)
    }
  }
}

function imageHost(url) {
  return url.protocol === 'https:' && !url.port && !url.username && !url.password &&
    (url.hostname === 'zimengxiong.com' || url.hostname === 'github.com' || url.hostname.endsWith('.githubusercontent.com'))
}

async function download(url) {
  if (url.hostname === 'github.com') {
    const blob = url.pathname.match(/^\/([^/]+)\/([^/]+)\/(?:blob|raw)\/(.+)$/)
    if (blob) url = new URL('/' + blob[1] + '/' + blob[2] + '/' + blob[3], 'https://raw.githubusercontent.com')
  }
  for (let hop = 0; hop < 6 && imageHost(url); hop++) {
    const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(30000) })
    if ([301, 302, 303, 307, 308].includes(response.status) && response.headers.has('location')) {
      url = new URL(response.headers.get('location'), url)
      await response.body?.cancel()
      continue
    }
    if (!response.ok) throw new Error('Remote image download failed: HTTP ' + response.status)
    const chunks = []
    let size = 0
    for await (const chunk of response.body) {
      size += chunk.length
      if (size > 32 * 1024 * 1024) throw new Error('Remote image exceeds 32 MiB')
      chunks.push(chunk)
    }
    return Buffer.concat(chunks)
  }
  throw new Error('Unsupported image redirect')
}

async function optimize(url) {
  const local = url.origin === site
  const file = decodeURIComponent(url.pathname.slice(1))
  if (local && !assets.has(file)) throw new Error('Missing image: ' + file)
  const bytes = local ? await readFile(file) : await download(url)
  const meta = await sharp(bytes, { animated: true }).metadata()
  const id = createHash('sha256').update(bytes).digest('hex').slice(0, 20)
  const stem = '/images/' + id
  if (!['jpeg', 'png', 'webp', 'gif', 'avif', 'heif', 'svg'].includes(meta.format)) throw new Error('Unsupported image format: ' + meta.format)
  const original = local ? url.pathname : stem + '.' + (meta.format === 'heif' ? 'avif' : meta.format)
  if (!local) await writeFile(path.join(output, original), bytes)
  if (meta.format === 'svg' || (local && file.startsWith('art/'))) return { src: original }
  const rotated = meta.orientation >= 5 && meta.orientation <= 8
  const width = rotated ? meta.height : meta.width
  const height = rotated ? meta.width : meta.pageHeight || meta.height
  const key = createHash('sha256').update(bytes).update(JSON.stringify(encoding)).digest('hex')
  if (manifest[key] && manifest[key].every(item => assets.has(item.src.slice(1)))) {
    return { ...responsive(manifest[key], width, height), src: original }
  }
  const candidates = []
  for (const w of new Set([...widths.filter(w => w < width), Math.min(width, encoding.maxWidth)])) {
    const buffer = await sharp(bytes, { animated: true }).autoOrient().resize({ width: w, withoutEnlargement: true }).webp({ quality: encoding.quality, keepDuplicateFrames: true }).toBuffer()
    encoded++
    const hash = createHash('sha256').update(buffer).digest('hex').slice(0, 20)
    const src = '/' + cacheDir + '/' + hash + '-' + w + '.webp'
    await writeFile(path.join(output, src), buffer)
    if (persist) await writeFile(src.slice(1), buffer)
    assets.add(src.slice(1))
    candidates.push({ src, width: w })
  }
  manifest[key] = candidates
  return { ...responsive(candidates, width, height), src: original }
}

function escape(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function clean(text) {
  return text.replace(/`/g, '').replace(/\s+/g, ' ').trim()
}

function committed(file) {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || null
  } catch {
    return null
  }
}

function breadcrumbs(items) {
  return { '@type': 'BreadcrumbList', '@id': items.at(-1).url + '#breadcrumb', itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: item.url })) }
}

function seo($, page) {
  const route = '/' + page.replace(/index\.html$/, '')
  const url = origin + route
  const home = { name: 'Zimeng Xiong', url: origin + '/' }
  let meta
  if (route === '/') {
    meta = {
      title: 'Zimeng Xiong',
      heading: 'Zimeng Xiong',
      type: 'website',
      description: 'Zimeng Xiong (Alpaca Engineering) — software and hardware projects including PancakeSlicer, ExcaliDash, WinMux, and Modelr.',
      lastmod: committed(page),
      graph: description => [
        {
          '@type': 'Person',
          '@id': person,
          name: 'Zimeng Xiong',
          givenName: 'Zimeng',
          familyName: 'Xiong',
          alternateName: ['Zimeng', 'Alpaca Engineering'],
          url: origin + '/',
          email: 'mailto:me@zimengxiong.com',
          sameAs: ['https://github.com/ZimengXiong', 'https://www.youtube.com/@alpacaengineering', 'https://x.com/zimengxiong', 'https://www.reddit.com/user/arduinoRPi4/', 'https://zime.ng/', 'https://excalidash.xyz/', 'https://pancake.cooking/', 'https://www.winmux.dev/', 'https://alpacawebservices.com/']
        },
        { '@type': 'WebSite', '@id': website, url: origin + '/', name: 'Zimeng Xiong', alternateName: 'zime.ng', inLanguage: 'en', publisher: { '@id': person } },
        { '@type': 'ProfilePage', '@id': url + '#webpage', url, name: 'Zimeng Xiong', description, inLanguage: 'en', isPartOf: { '@id': website }, mainEntity: { '@id': person }, about: { '@id': person } }
      ]
    }
  } else if (route === '/things/') {
    const items = []
    for (const element of $('pre.m span.r')) {
      const span = $(element)
      if (!/--i:3(;|$)/.test(span.attr('style') || '')) continue
      const link = span.children('a').first()
      if (!link.length) continue
      items.push({ '@type': 'ListItem', position: items.length + 1, name: clean(link.text()), url: new URL(link.attr('href'), url).href.replace(site + '/', origin + '/') })
    }
    meta = {
      title: 'Things — Zimeng Xiong',
      heading: 'Things',
      type: 'website',
      description: 'Projects by Zimeng Xiong: WinMux, PancakeSlicer, ExcaliDash, tinyTouch, swipeType, Modelr, hunyuan3D-mlx-swift, and more macOS, 3D printing, and ML tools.',
      lastmod: committed(page),
      graph: description => [
        { '@type': 'CollectionPage', '@id': url + '#webpage', url, name: 'Things', description, inLanguage: 'en', isPartOf: { '@id': website }, about: { '@id': person }, author: { '@id': person }, breadcrumb: { '@id': url + '#breadcrumb' }, mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items } },
        breadcrumbs([home, { name: 'Things', url }])
      ]
    }
  } else {
    throw new Error('No SEO metadata for ' + page)
  }
  urls.push({ url, lastmod: meta.lastmod })
  const tags = [
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' }],
    ['link', { rel: 'canonical', href: url }],
    ['link', { rel: 'icon', href: '/alpaca.svg', type: 'image/svg+xml' }],
    ['meta', { property: 'og:site_name', content: 'Zimeng Xiong' }],
    ['meta', { property: 'og:locale', content: 'en_US' }],
    ['meta', { property: 'og:type', content: meta.type }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:title', content: meta.heading }]
  ]
  tags.push(
    ['meta', { name: 'twitter:site', content: '@zimengxiong' }],
    ['meta', { name: 'twitter:creator', content: '@zimengxiong' }],
    ['meta', { name: 'twitter:title', content: meta.heading }]
  )
  const graph = JSON.stringify({ '@context': 'https://schema.org', '@graph': meta.graph(meta.description) }).replace(/</g, '\\u003c')
  const html = tags.map(([tag, attrs]) => '<' + tag + Object.entries(attrs).map(([k, v]) => ' ' + k + '="' + escape(v) + '"').join('') + '>').join('\n') + '\n<script type="application/ld+json">' + graph + '</script>\n' + analytics
  $('head meta[name="description"], head link[rel="canonical"], head link[rel="icon"], head link[rel="apple-touch-icon"]').remove()
  $('title').text(meta.title).after('\n' + html)
}

async function discovery() {
  urls.sort((a, b) => a.url.localeCompare(b.url))
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(item => '  <url>\n    <loc>' + escape(item.url) + '</loc>\n' + (item.lastmod ? '    <lastmod>' + item.lastmod + '</lastmod>\n' : '') + '  </url>\n').join('') + '</urlset>\n'
  const llms = '# Zimeng Xiong\n\n' +
    '> Zimeng Xiong builds software and hardware projects and publishes under the name Alpaca Engineering, including the YouTube channel @alpacaengineering. This site (zimengxiong.com, also served at zime.ng) lists projects.\n\n' +
    '- Email: me@zimengxiong.com\n- GitHub: https://github.com/ZimengXiong\n- YouTube: https://www.youtube.com/@alpacaengineering\n- X: https://x.com/zimengxiong\n\n' +
    '## Projects\n\n' +
    '- [PancakeSlicer](https://pancake.cooking/): self-hostable, non-planar 3D printing slicer.\n' +
    '- [ExcaliDash](https://excalidash.xyz/): self-hosted Excalidraw workspace with saved drawings, collections, and real-time collaboration.\n' +
    '- [WinMux](https://www.winmux.dev/): batteries-included window manager for macOS.\n' +
    '- [Modelr](https://github.com/ZimengXiong/Modelr): image to 3D on your Mac.\n' +
    '- [Things](' + origin + '/things/): full project list, including tinyTouch, swipeType, and hunyuan3D-mlx-swift.\n'
  await writeFile(path.join(output, 'sitemap.xml'), sitemap)
  await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n')
  await writeFile(path.join(output, 'llms.txt'), llms)
  await writeFile(path.join(output, indexNowKey + '.txt'), indexNowKey)
}

function responsive(candidates, width, height) {
  return { srcset: candidates.map(item => item.src + ' ' + item.width + 'w').join(', '), sizes: '(max-width: ' + width + 'px) 100vw, ' + width + 'px', width, height }
}

await rm(output, { recursive: true, force: true })
await copySite()
await mirrorEngineeringPortfolio('makerportfolio', path.join(output, 'cornell-portfolio', 'engineering'))
await buildCollegePages()
await mkdir(path.join(output, cacheDir), { recursive: true })
if (persist) await mkdir(cacheDir, { recursive: true })
for (const page of pages) {
  const $ = load(await readFile(page, 'utf8'), { scriptingEnabled: false })
  for (const element of $('img[src]')) {
    const img = $(element)
    const url = new URL(img.attr('src'), new URL(page, site))
    if (url.origin !== site && !imageHost(url)) continue
    if (!processed.has(url.href)) processed.set(url.href, await optimize(url))
    const attributes = processed.get(url.href)
    for (const [name, value] of Object.entries(attributes)) {
      if (!img.attr(name) || name === 'src') img.attr(name, String(value))
    }
  }
  seo($, page)
  await writeFile(path.join(output, page), $.html())
}
await discovery()
for (const file of assets) {
  if (!file.startsWith('images/') || file.startsWith(cacheDir + '/') || !/\.(png|jpe?g|gif|webp|avif|svg)$/i.test(file)) continue
  const url = new URL('/' + file, site)
  if (!processed.has(url.href)) processed.set(url.href, await optimize(url))
}
if (persist) await writeFile(manifestFile, JSON.stringify(manifest, null, 2) + '\n')
console.log('Built ' + pages.length + ' pages and processed ' + processed.size + ' distinct image URLs; encoded ' + encoded + ' new variants')
