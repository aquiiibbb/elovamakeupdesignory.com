// Build ke baad har page ka alag HTML, sitemap.xml aur robots.txt banata hai
import fs from 'node:fs'

const data = JSON.parse(fs.readFileSync('src/seo.json', 'utf8'))
const host = process.env.SITE_URL || 'https://www.elovaa.com'
const site = host && (host.startsWith('http') ? host : `https://${host}`).replace(/\/+$/, '')
const template = fs.readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const [path, page] of Object.entries(data)) {
  const t = esc(page.title), d = esc(page.description)
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Elovaa',
    description: data['/'].description,
    telephone: '+91-7890009119',
    address: { '@type': 'PostalAddress', streetAddress: '14/20, Chowbaga Rd, Picnic Garden, Tiljala', postalCode: '700039', addressLocality: 'Kolkata', addressRegion: 'West Bengal', addressCountry: 'IN' },
    ...(site && { url: site, logo: `${site}/logo1.png` }),
  }
  const extra = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Elovaa" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta name="twitter:card" content="summary" />`,
    site && `<link rel="canonical" href="${site}${path}" />`,
    site && `<meta property="og:url" content="${site}${path}" />`,
    site && `<meta property="og:image" content="${site}/logo1.png" />`,
    `<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
  ].filter(Boolean).join('\n    ')
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${t}</title>`)
    .replace(/(name="description" content=")[^"]*/, (_, a) => a + d)
    .replace(/(name="keywords" content=")[^"]*/, (_, a) => a + esc(page.keywords))
    .replace('</head>', () => `  ${extra}\n  </head>`)
  const dir = `dist${path === '/' ? '' : path}`
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(`${dir}/index.html`, html)
}

let robots = 'User-agent: *\nAllow: /\n'
if (site) {
  const urls = Object.keys(data).map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')
  fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  robots += `Sitemap: ${site}/sitemap.xml\n`
} else console.warn('SITE_URL set nahi hai: sitemap aur canonical skip hue')
fs.writeFileSync('dist/robots.txt', robots)
