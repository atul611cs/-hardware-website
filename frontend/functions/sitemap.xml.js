const SITE_URL = 'https://www.balajifoundersandengineers.com'
const DEFAULT_API_URL = 'https://hardware-website.onrender.com/api'

const STATIC_PAGES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/products', changefreq: 'daily', priority: '0.9' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms', changefreq: 'yearly', priority: '0.3' },
]

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

const formatLastMod = (dateValue) => {
  if (!dateValue) return null
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return null
  return date.toISOString().split('T')[0]
}

const collectCategories = (categories, map = new Map()) => {
  if (!Array.isArray(categories)) return map
  for (const cat of categories) {
    if (cat?.slug && !map.has(cat.slug)) {
      map.set(cat.slug, formatLastMod(cat.updatedAt))
    }
    if (Array.isArray(cat?.children) && cat.children.length > 0) {
      collectCategories(cat.children, map)
    }
  }
  return map
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(20000),
  })
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`)
  }
  return res.json()
}

async function fetchAllProducts(apiBase) {
  const products = new Map()
  const firstPage = await fetchJson(`${apiBase}/products?limit=1000&page=1`)
  for (const item of firstPage?.data || []) {
    if (item?.slug && !products.has(item.slug)) {
      products.set(item.slug, formatLastMod(item.updatedAt))
    }
  }

  const totalPages = Math.min(Number(firstPage?.pagination?.pages || 1), 20)
  for (let page = 2; page <= totalPages; page += 1) {
    const pageData = await fetchJson(`${apiBase}/products?limit=1000&page=${page}`)
    for (const item of pageData?.data || []) {
      if (item?.slug && !products.has(item.slug)) {
        products.set(item.slug, formatLastMod(item.updatedAt))
      }
    }
  }
  return products
}

const buildUrlEntry = ({ loc, lastmod, changefreq, priority }) => {
  const lines = [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
  ]
  if (lastmod) {
    lines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`)
  }
  if (changefreq) {
    lines.push(`    <changefreq>${escapeXml(changefreq)}</changefreq>`)
  }
  if (priority) {
    lines.push(`    <priority>${escapeXml(priority)}</priority>`)
  }
  lines.push('  </url>')
  return lines.join('\n')
}

export async function onRequestGet(context) {
  const apiBase = (context?.env?.VITE_API_URL || DEFAULT_API_URL).replace(/\/+$/, '')

  const [categoriesResult, productsResult] = await Promise.allSettled([
    fetchJson(`${apiBase}/categories`),
    fetchAllProducts(apiBase),
  ])

  const entries = STATIC_PAGES.map((page) =>
    buildUrlEntry({
      loc: `${SITE_URL}${page.path}`,
      changefreq: page.changefreq,
      priority: page.priority,
    })
  )

  if (categoriesResult.status === 'fulfilled') {
    const categories = collectCategories(categoriesResult.value?.data)
    for (const [slug, lastmod] of categories.entries()) {
      entries.push(
        buildUrlEntry({
          loc: `${SITE_URL}/category/${encodeURIComponent(slug)}`,
          lastmod,
          changefreq: 'weekly',
          priority: '0.8',
        })
      )
    }
  }

  if (productsResult.status === 'fulfilled') {
    for (const [slug, lastmod] of productsResult.value.entries()) {
      entries.push(
        buildUrlEntry({
          loc: `${SITE_URL}/products/${encodeURIComponent(slug)}`,
          lastmod,
          changefreq: 'weekly',
          priority: '0.7',
        })
      )
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
