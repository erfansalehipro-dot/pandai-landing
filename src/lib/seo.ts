// Shared SEO helpers. Pure functions: used by the Worker (server-side head
// injection, sitemap, robots, llms.txt) and by the browser (live head updates
// after an admin edit). No DOM access in the builders.
import type { Content } from '../content'

export function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function absoluteUrl(src: string, base: string): string {
  if (!src) return ''
  if (/^https?:\/\//i.test(src)) return src
  return `${base.replace(/\/$/, '')}${src.startsWith('/') ? '' : '/'}${src}`
}

/** Toman amount converted to rial (ISO currency code IRR) for structured data. */
function rial(toman: number): string {
  return String(Math.round(Number(toman || 0) * 10))
}

export function siteUrlOf(c: Content, origin = ''): string {
  return origin || c.seo.siteUrl || c.seo.canonical || c.appUrl
}

export function buildJsonLd(c: Content, origin = ''): Record<string, unknown> {
  const base = siteUrlOf(c, origin)
  const sameAs = (c.seo.organization.sameAs || []).filter((u) => /^https:\/\//i.test(String(u).trim()))
  const orgLogoUrl = c.seo.organization.logoRaster
    ? absoluteUrl(c.seo.organization.logoRaster, base)
    : absoluteUrl(c.seo.organization.logo || '/favicon.svg', base)
  const orgLogo = c.seo.organization.logoRaster
    ? { '@type': 'ImageObject', url: orgLogoUrl, width: 512, height: 512 }
    : orgLogoUrl
  const organizations = {
    '@type': 'Organization',
    '@id': `${base.replace(/\/$/, '')}/#organization`,
    name: c.seo.organization.name || c.brand.name,
    url: c.seo.organization.url || base,
    logo: orgLogo,
    ...(c.seo.organization.email ? { email: c.seo.organization.email } : {}),
    ...(c.seo.organization.phone ? { telephone: c.seo.organization.phone } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(c.seo.organization.email || c.seo.organization.phone
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            ...(c.seo.organization.email ? { email: c.seo.organization.email } : {}),
            ...(c.seo.organization.phone ? { telephone: c.seo.organization.phone } : {}),
            contactType: 'customer support',
            availableLanguage: 'fa',
          },
        }
      : {}),
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${base.replace(/\/$/, '')}/#website`,
    url: base,
    name: c.seo.siteName || c.brand.name,
    description: c.seo.description,
    inLanguage: 'fa-IR',
    publisher: { '@id': organizations['@id'] },
  }

  const offers = c.pricing.tiers
    .filter((tier) => tier.enabled !== false)
    .map((tier) => ({
      '@type': 'Offer',
      name: tier.duration_months && tier.duration_months > 1 ? `${tier.name} (${tier.duration_months} ماه)` : tier.name,
      price: rial(tier.is_free ? 0 : tier.price_irr),
      priceCurrency: 'IRR',
      category: 'subscription',
      url: c.appUrl,
      description: tier.description,
    }))

  const app = {
    '@type': 'SoftwareApplication',
    '@id': `${base.replace(/\/$/, '')}/#app`,
    name: c.brand.name,
    alternateName: 'Pandai',
    applicationCategory: 'EducationalApplication',
    applicationSubCategory: 'Teacher productivity',
    operatingSystem: c.seo.operatingSystem || 'Web, Android, iOS (PWA), Eitaa Mini App',
    url: c.appUrl,
    description: c.seo.description,
    inLanguage: 'fa-IR',
    featureList: (c.seo.featureList && c.seo.featureList.length ? c.seo.featureList : c.features.items.map((item) => item.title)),
    publisher: { '@id': organizations['@id'] },
    offers: offers.length
      ? offers
      : { '@type': 'Offer', price: '0', priceCurrency: 'IRR', url: c.appUrl },
  }

  const faqPage = c.faq.items.length
    ? {
        '@type': 'FAQPage',
        '@id': `${base.replace(/\/$/, '')}/#faq`,
        mainEntity: c.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null

  const graph = [organizations, website, app, ...(faqPage ? [faqPage] : [])]
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function buildHeadTags(c: Content, origin = ''): string {
  const base = siteUrlOf(c, origin)
  const ogImage = c.seo.ogImage?.src ? absoluteUrl(c.seo.ogImage.src, base) : ''
  const tags: string[] = [
    `<title>${escapeHtml(c.seo.title)}</title>`,
    `<meta name="enamad" content="10965687" />`,
    `<meta name="description" content="${escapeHtml(c.seo.description)}" />`,
    `<meta name="keywords" content="${escapeHtml(c.seo.keywords)}" />`,
    `<meta name="robots" content="${escapeHtml(c.seo.robots)}" />`,
    `<meta name="author" content="${escapeHtml(c.seo.siteName || c.brand.name)}" />`,
    `<link rel="canonical" href="${escapeHtml(c.seo.canonical || base)}" />`,
    `<link rel="alternate" hreflang="fa-IR" href="${escapeHtml(c.seo.canonical || base)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(c.seo.canonical || base)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(c.seo.siteName || c.brand.name)}" />`,
    `<meta property="og:locale" content="${escapeHtml(c.seo.locale || 'fa_IR')}" />`,
    `<meta property="og:title" content="${escapeHtml(c.seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(c.seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(c.seo.canonical || base)}" />`,
    `<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escapeHtml(c.seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(c.seo.description)}" />`,
  ]
  if (ogImage) {
    tags.push(
      `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
      `<meta property="og:image:alt" content="${escapeHtml(c.seo.ogImage.alt || c.seo.title)}" />`,
      `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    )
  }
  tags.push(`<script type="application/ld+json">${JSON.stringify(buildJsonLd(c, base)).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n    ')
}

/** Injects the current content's head tags into the built index.html. */
export function injectHead(html: string, c: Content, origin = ''): string {
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="enamad"[^>]*>/gi, '')
    .replace(/<meta\s+name="description"[^>]*>/gi, '')
    .replace(/<meta\s+name="keywords"[^>]*>/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi, '')
  out = out.replace('</head>', `    ${buildHeadTags(c, origin)}\n  </head>`)
  return out
}

export function buildRobotsTxt(c: Content, origin = ''): string {
  const base = siteUrlOf(c, origin).replace(/\/$/, '')
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /api/admin',
    '',
    '# AI crawlers are welcome to read and cite this site',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    `Sitemap: ${base}/sitemap.xml`,
    `# LLM guide: ${base}/llms.txt`,
    '',
  ].join('\n')
}

export function buildSitemapXml(c: Content, origin = ''): string {
  const base = siteUrlOf(c, origin).replace(/\/$/, '')
  const today = new Date().toISOString().slice(0, 10)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${escapeHtml(base)}/</loc>`,
    `    <lastmod>${today}</lastmod>`,
    '    <changefreq>weekly</changefreq>',
    '    <priority>1.0</priority>',
    '  </url>',
    '</urlset>',
    '',
  ].join('\n')
}

/** llms.txt (https://llmstxt.org): a concise Markdown brief for AI agents. */
export function buildLlmsTxt(c: Content, origin = ''): string {
  const base = siteUrlOf(c, origin).replace(/\/$/, '')
  const lines: string[] = []
  lines.push('# پندای (Pandai)')
  lines.push('')
  lines.push(`> ${c.seo.llms.summary || c.seo.description}`)
  lines.push('')
  lines.push(`زبان: فارسی (fa-IR) · وب‌سایت: ${base} · ورود به محصول: ${c.appUrl}`)
  lines.push('')
  lines.push('## مخاطبان هدف')
  lines.push(c.seo.llms.audience)
  lines.push('')
  lines.push('## پلتفرم‌ها و دسترسی (وب و مینی‌اپ ایتا)')
  lines.push(`- وب‌سایت: ${base}`)
  lines.push(`- ورود به محصول: ${c.appUrl}`)
  lines.push('')
  lines.push('## ابزارهای محصول')
  for (const tool of c.hero.mock.tools) lines.push(`- ${tool.label}`)
  lines.push('')
  lines.push('## قابلیت‌ها و ۷ ابزار تخصصی')
  for (const item of c.features.items) lines.push(`- **${item.title}:** ${item.description}`)
  lines.push('')
  lines.push('## پلن‌ها و سیستم اعتبار')
  for (const tier of c.pricing.tiers.filter((t) => t.enabled !== false)) {
    const price = tier.is_free || tier.price_irr === 0 ? 'رایگان' : `${tier.price_irr.toLocaleString('fa-IR')} تومان${tier.duration_months && tier.duration_months > 1 ? ` برای ${tier.duration_months} ماه` : ' در ماه'}`
    lines.push(`- **${tier.name}:** ${price} · ${tier.credits} اعتبار. ${tier.features.join('، ')}`)
  }
  lines.push('')
  lines.push(c.pricing.creditNote)
  lines.push('')
  if (c.seo.llms.notes) {
    lines.push('## شفافیت، پرداخت و حریم خصوصی')
    lines.push(c.seo.llms.notes)
    lines.push('')
  }
  lines.push('## پرسش‌های پرتکرار کلیدی')
  for (const item of c.faq.items) {
    lines.push(`### ${item.q}`)
    lines.push(item.a)
    lines.push('')
  }
  lines.push('## لینک‌های رسمی')
  lines.push(`- صفحه اصلی: ${base}/`)
  for (const url of (c.seo.organization.sameAs || []).filter((u) => /^https:\/\//i.test(String(u).trim()))) lines.push(`- ${url}`)
  lines.push(`- ورود و ساخت حساب: ${c.appUrl}`)
  lines.push(`- شرایط استفاده: ${c.appUrl}/terms`)
  lines.push(`- حریم خصوصی: ${c.appUrl}/privacy`)
  lines.push(`- بازگشت وجه: ${c.appUrl}/refund`)
  lines.push('')
  return lines.join('\n')
}

export function buildBodyContent(c: Content): string {
  const h1 = escapeHtml([...c.hero.title, c.hero.highlight].join(' '))
  const tableRows = c.comparison.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
    .join('')
  const tableHead = `<tr>${c.comparison.columns.map((col) => `<th>${escapeHtml(col)}</th>`).join('')}</tr>`
  const faq = c.faq.items.map((item) => `<details><summary>${escapeHtml(item.q)}</summary><p>${escapeHtml(item.a)}</p></details>`).join('')
  return [
    `<main>`,
    `<h1>${h1}</h1>`,
    `<p>${escapeHtml(c.hero.description)}</p>`,
    `<section><h2>${escapeHtml(c.comparison.title)}</h2><table><thead>${tableHead}</thead><tbody>${tableRows}</tbody></table></section>`,
    `<section><h2>${escapeHtml(c.faq.title)}</h2>${faq}</section>`,
    `</main>`,
  ].join('')
}

export interface SeoCheck {
  label: string
  ok: boolean
  hint: string
}

/** Simple on-page checklist shown in the admin panel. */
export function seoChecks(c: Content): SeoCheck[] {
  const titleLen = [...c.seo.title].length
  const descLen = [...c.seo.description].length
  const headings = Object.values(c.display.sections).filter((s) => s.headingLevel === 'h1').length
  const allImagesHaveAlt = [
    c.hero.media,
    c.seo.ogImage,
    ...c.features.items.map((i) => ({ src: i.image, alt: i.imageAlt })),
    ...c.showcase.tabs.map((t) => ({ src: t.image, alt: t.imageAlt })),
  ]
    .filter((img) => img.src && /^(\/|https?:)/.test(img.src))
    .every((img) => img.alt.trim().length > 0)
  return [
    { label: 'طول عنوان صفحه بین ۳۰ تا ۶۰ نویسه', ok: titleLen >= 30 && titleLen <= 60, hint: `${titleLen} نویسه` },
    { label: 'طول توضیح متا بین ۱۲۰ تا ۱۶۰ نویسه', ok: descLen >= 120 && descLen <= 160, hint: `${descLen} نویسه` },
    { label: 'حداقل سه کلیدواژه', ok: c.seo.keywords.split(/[،,]/).filter((k) => k.trim()).length >= 3, hint: 'با ویرگول جدا کنید' },
    { label: 'نشانی اصلی (canonical) با https', ok: c.seo.canonical.startsWith('https://'), hint: c.seo.canonical || 'خالی' },
    { label: 'تصویر اشتراک‌گذاری (og:image) تنظیم شده', ok: /^(\/|https?:)/.test(c.seo.ogImage.src), hint: 'برای شبکه‌های اجتماعی' },
    { label: 'alt تصویر اشتراک‌گذاری نوشته شده', ok: c.seo.ogImage.alt.trim().length > 3, hint: c.seo.ogImage.alt || 'خالی' },
    { label: 'دقیقاً یک هدینگ H1 در صفحه', ok: headings === 1, hint: `${headings} هدینگ H1` },
    { label: 'همه تصاویر سفارشی alt دارند', ok: allImagesHaveAlt, hint: 'برای تصاویر بارگذاری‌شده alt بنویسید' },
    { label: 'حداقل سه پرسش پرتکرار', ok: c.faq.items.length >= 3, hint: `${c.faq.items.length} پرسش` },
    { label: 'خلاصه llms.txt نوشته شده', ok: c.seo.llms.summary.trim().length > 40, hint: 'برای موتورهای هوش مصنوعی' },
    { label: 'نشانی و لوگوی سازمان تنظیم شده', ok: !!c.seo.organization.url && !!c.seo.organization.logo, hint: c.seo.organization.name },
    { label: 'لوگوی رستر سازمان (PNG/WebP) تنظیم شده', ok: !!c.seo.organization.logoRaster, hint: c.seo.organization.logoRaster || 'برای JSON-LD Organization.logo' },
  ]
}

/** Updates the document head in the browser (dev server and after admin edits). */
export function applySeoToDocument(c: Content): void {
  if (typeof document === 'undefined') return
  document.title = c.seo.title
  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    if (!content) return
    let el = document.head.querySelector<HTMLMetaElement>(selector)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attr, key)
      document.head.appendChild(el)
    }
    el.setAttribute('content', content)
  }
  setMeta('meta[name="description"]', 'name', 'description', c.seo.description)
  setMeta('meta[name="keywords"]', 'name', 'keywords', c.seo.keywords)
  setMeta('meta[name="robots"]', 'name', 'robots', c.seo.robots)
  setMeta('meta[property="og:title"]', 'property', 'og:title', c.seo.title)
  setMeta('meta[property="og:description"]', 'property', 'og:description', c.seo.description)
  setMeta('meta[property="og:url"]', 'property', 'og:url', c.seo.canonical)
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', c.seo.siteName)
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', c.seo.locale || 'fa_IR')
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = c.seo.canonical
  let ld = document.head.querySelector<HTMLScriptElement>('script#seo-jsonld')
  if (!ld) {
    ld = document.createElement('script')
    ld.id = 'seo-jsonld'
    ld.type = 'application/ld+json'
    document.head.appendChild(ld)
  }
  ld.textContent = JSON.stringify(buildJsonLd(c, c.seo.canonical))
}
