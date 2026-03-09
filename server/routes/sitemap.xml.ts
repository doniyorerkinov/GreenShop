const SITE_URL = 'https://www.greenshop.com'
const TOTAL_PRODUCTS = 30

interface SitemapUrl {
  loc: string
  lastmod?: string
  changefreq: string
  priority: string
}

export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=3600')

  const today = new Date().toISOString().split('T')[0]

  const staticUrls: SitemapUrl[] = [
    { loc: '/',      lastmod: today, changefreq: 'daily',  priority: '1.0' },
    { loc: '/shop',  lastmod: today, changefreq: 'daily',  priority: '0.9' }
  ]

  const productUrls: SitemapUrl[] = Array.from({ length: TOTAL_PRODUCTS }, (_, i) => ({
    loc: `/product/${i + 1}`,
    lastmod: today,
    changefreq: 'weekly',
    priority: '0.8'
  }))

  const allUrls = [...staticUrls, ...productUrls]

  const urlEntries = allUrls
    .map(u =>
      [
        '  <url>',
        `    <loc>${SITE_URL}${u.loc}</loc>`,
        u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>` : '',
        `    <changefreq>${u.changefreq}</changefreq>`,
        `    <priority>${u.priority}</priority>`,
        '  </url>'
      ]
        .filter(Boolean)
        .join('\n')
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
    http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urlEntries}
</urlset>`
})
