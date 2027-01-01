import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

import { defaultContent, type Content } from '../content'
import { mergeContent } from '../lib/merge'
import { buildBodyContent, buildLlmsTxt, buildRobotsTxt, buildSitemapXml, injectHead } from '../lib/seo'

// The Worker in front of the static site: serves the built landing page with
// server-side SEO tags, the editable content API, the admin panel API and the
// SEO files (robots.txt, sitemap.xml, llms.txt).
type KVLike = {
  get(key: string, type?: 'text' | 'arrayBuffer' | 'json'): Promise<unknown>
  put(key: string, value: string | ArrayBuffer, options?: { metadata?: Record<string, unknown> }): Promise<void>
  delete(key: string): Promise<void>
}

type Env = {
  ASSETS: Fetcher
  CONTENT_KV?: KVLike
  ADMIN_PASSWORD?: string
  ADMIN_COOKIE_SECURE?: string
}

const CONTENT_KEY = 'landing:content'
const ASSET_PREFIX = 'asset:'
const SESSION_HOURS = 12
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024

// In-memory fallback when the KV namespace is not configured (local preview).
const memoryStore = new Map<string, { value: string | ArrayBuffer; contentType?: string }>()

const encoder = new TextEncoder()
const decoder = new TextDecoder()

function passwordOf(env: Env): string {
  return env.ADMIN_PASSWORD && env.ADMIN_PASSWORD.length >= 4 ? env.ADMIN_PASSWORD : 'pandai-admin'
}

async function kvText(env: Env, key: string): Promise<string | null> {
  if (env.CONTENT_KV) {
    const value = await env.CONTENT_KV.get(key, 'text')
    return typeof value === 'string' ? value : null
  }
  const item = memoryStore.get(key)
  return typeof item?.value === 'string' ? item.value : null
}

async function kvPutText(env: Env, key: string, value: string): Promise<void> {
  if (env.CONTENT_KV) {
    await env.CONTENT_KV.put(key, value)
    return
  }
  memoryStore.set(key, { value })
}

async function kvDelete(env: Env, key: string): Promise<void> {
  if (env.CONTENT_KV) {
    await env.CONTENT_KV.delete(key)
    return
  }
  memoryStore.delete(key)
}

async function kvPutAsset(env: Env, key: string, value: ArrayBuffer, contentType: string): Promise<void> {
  if (env.CONTENT_KV) {
    await env.CONTENT_KV.put(key, value, { metadata: { contentType } })
    return
  }
  memoryStore.set(key, { value, contentType })
}

async function kvGetAsset(env: Env, key: string): Promise<{ value: ArrayBuffer; contentType: string } | null> {
  if (env.CONTENT_KV) {
    const value = (await env.CONTENT_KV.get(key, 'arrayBuffer')) as ArrayBuffer | null
    if (!value) return null
    return { value, contentType: 'application/octet-stream' }
  }
  const item = memoryStore.get(key)
  if (!item || typeof item.value === 'string') return null
  return { value: item.value, contentType: item.contentType || 'application/octet-stream' }
}

async function readContent(env: Env): Promise<Content> {
  try {
    const raw = await kvText(env, CONTENT_KEY)
    if (!raw) return defaultContent
    return mergeContent(defaultContent, JSON.parse(raw))
  } catch {
    return defaultContent
  }
}

async function saveContent(env: Env, payload: unknown): Promise<Content> {
  const merged = mergeContent(defaultContent, payload)
  await kvPutText(env, CONTENT_KEY, JSON.stringify(merged))
  return merged
}

function b64url(bytes: Uint8Array): string {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function unb64url(text: string): Uint8Array {
  const base64 = text.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
  const binary = atob(padded)
  const out = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i)
  return out
}

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(data))
  return b64url(new Uint8Array(sig))
}

async function makeToken(env: Env): Promise<string> {
  const payload = b64url(encoder.encode(JSON.stringify({ exp: Date.now() + SESSION_HOURS * 3600 * 1000 })))
  return `${payload}.${await hmac(passwordOf(env), payload)}`
}

function readCookie(header: string | null, name: string): string {
  if (!header) return ''
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return rest.join('=')
  }
  return ''
}

async function isAdmin(env: Env, request: Request): Promise<boolean> {
  const token = readCookie(request.headers.get('cookie'), 'pandai_admin')
  if (!token) return false
  const [payload, signature] = token.split('.')
  if (!payload || !signature) return false
  try {
    const expected = await hmac(passwordOf(env), payload)
    if (expected !== signature) return false
    const data = JSON.parse(decoder.decode(unb64url(payload))) as { exp?: number }
    return typeof data.exp === 'number' && data.exp > Date.now()
  } catch {
    return false
  }
}

function authCookie(env: Env, token: string, maxAge: number): string {
  const secure = env.ADMIN_COOKIE_SECURE === 'true' || env.ADMIN_COOKIE_SECURE === '1' ? '; Secure' : ''
  return `pandai_admin=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`
}

const app = new Hono<{ Bindings: Env }>()

const smallBody = bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'حجم درخواست بیش از حد مجاز است.' }, 413) })

app.get('/api/health', (c) => c.json({ ok: true }))

// Newsletter / waitlist capture kept for compatibility; it only acknowledges.
app.post('/api/subscribe', smallBody, async (c) => {
  const body = await c.req.json<{ email?: unknown }>().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return c.json({ error: 'نشانی ایمیل معتبر وارد کنید.' }, 400)
  }
  return c.json({ ok: true, demo: true })
})

// ---------- Public content ----------
app.get('/api/content', async (c) => {
  const content = await readContent(c.env)
  return c.json({ success: true, data: content }, 200, { 'cache-control': 'no-cache' })
})

// ---------- Admin auth ----------
app.post('/api/admin/login', smallBody, async (c) => {
  const body = await c.req.json<{ password?: unknown }>().catch(() => null)
  const password = typeof body?.password === 'string' ? body.password : ''
  if (!password || password !== passwordOf(c.env)) {
    return c.json({ error: 'رمز عبور نادرست است.' }, 401)
  }
  const token = await makeToken(c.env)
  return c.json({ success: true, data: { authenticated: true } }, 200, {
    'set-cookie': authCookie(c.env, token, SESSION_HOURS * 3600),
  })
})

app.post('/api/admin/logout', smallBody, (c) => {
  return c.json({ success: true }, 200, { 'set-cookie': authCookie(c.env, '', 0) })
})

app.get('/api/admin/session', async (c) => {
  return c.json({ success: true, data: { authenticated: await isAdmin(c.env, c.req.raw) } })
})

// ---------- Admin content ----------
app.get('/api/admin/content', async (c) => {
  if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
  return c.json({ success: true, data: await readContent(c.env) }, 200, { 'cache-control': 'no-store' })
})

app.put(
  '/api/admin/content',
  bodyLimit({ maxSize: 2 * 1024 * 1024, onError: (c) => c.json({ error: 'حجم محتوا بیش از حد مجاز است.' }, 413) }),
  async (c) => {
    if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
    const body = await c.req.json<{ content?: unknown }>().catch(() => null)
    if (!body || typeof body.content !== 'object' || body.content === null || Array.isArray(body.content)) {
      return c.json({ error: 'ساختار محتوا معتبر نیست.' }, 400)
    }
    const saved = await saveContent(c.env, body.content)
    return c.json({ success: true, data: saved })
  },
)

app.post('/api/admin/reset', smallBody, async (c) => {
  if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
  await kvDelete(c.env, CONTENT_KEY)
  return c.json({ success: true, data: defaultContent })
})

const SNAPSHOT_KEY = 'landing:snapshots'
const MAX_SNAPSHOTS = 10
const MAX_BACKUP_BYTES = 2 * 1024 * 1024

interface BackupSnapshot {
  id: string
  label: string
  createdAt: string
  content: Content
}

async function readSnapshots(env: Env): Promise<BackupSnapshot[]> {
  const raw = await kvText(env, SNAPSHOT_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as BackupSnapshot[]) : []
  } catch {
    return []
  }
}

async function writeSnapshots(env: Env, snapshots: BackupSnapshot[]): Promise<void> {
  const trimmed = snapshots.slice(-MAX_SNAPSHOTS)
  await kvPutText(env, SNAPSHOT_KEY, JSON.stringify(trimmed))
}

function validateBackupContent(input: unknown): { ok: boolean; errors: string[]; content?: Content } {
  const errors: string[] = []
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, errors: ['بدنهٔ درخواست باید یک شیء JSON باشد.'] }
  }
  const raw = input as Record<string, unknown>
  const candidate = (raw.content && typeof raw.content === 'object' && !Array.isArray(raw.content))
    ? raw.content
    : raw
  if (candidate === raw && raw._meta) {
    // allow _meta at top level
  }
  const meta = (candidate as Record<string, unknown>)._meta
  if (meta && typeof meta === 'object' && !Array.isArray(meta)) {
    const m = meta as Record<string, unknown>
    if (m.schema_version && m.schema_version !== '1.0') {
      errors.push('_meta.schema_version باید "1.0" باشد.')
    }
  }
  // prototype pollution guard
  for (const dangerous of ['__proto__', 'constructor', 'prototype']) {
    if (Object.prototype.hasOwnProperty.call(candidate, dangerous)) errors.push(`کلید غیرمجاز: ${dangerous}`)
  }
  const merged = mergeContent(defaultContent, candidate)
  // type checks for key fields
  if (typeof merged.seo?.siteUrl !== 'string' || !/^https?:\/\//.test(merged.seo.siteUrl)) errors.push('seo.siteUrl باید یک نشانی https معتبر باشد.')
  if (typeof merged.appUrl !== 'string' || !/^https?:\/\//.test(merged.appUrl)) errors.push('appUrl باید یک نشانی معتبر باشد.')
  if (typeof merged.seo?.canonical !== 'string' || !/^https?:\/\//.test(merged.seo.canonical)) errors.push('seo.canonical باید یک نشانی https معتبر باشد.')
  if (!Array.isArray(merged.pricing?.tiers)) errors.push('pricing.tiers باید آرایه باشد.')
  else {
    merged.pricing.tiers.forEach((tier, i) => {
      if (typeof tier.slug !== 'string' || !tier.slug.trim()) errors.push(`plans[${i}].slug اجباری است.`)
      if (typeof tier.name !== 'string' || !tier.name.trim()) errors.push(`plans[${i}].name اجباری است.`)
      if (typeof tier.duration_months !== 'number' || tier.duration_months < 0) errors.push(`plans[${i}].duration_months باید عدد نامنفی باشد.`)
      if (typeof tier.credits !== 'number' || tier.credits < 0) errors.push(`plans[${i}].credits باید عدد نامنفی باشد.`)
      if (typeof tier.price_irr !== 'number' || tier.price_irr < 0) errors.push(`plans[${i}].price_irr باید عدد نامنفی باشد.`)
      if (typeof tier.discount_percent !== 'number' || tier.discount_percent < 0) errors.push(`plans[${i}].discount_percent باید عدد نامنفی باشد.`)
    })
  }
  if (!Array.isArray(merged.faq?.items)) errors.push('faq.items باید آرایه باشد.')
  if (errors.length) return { ok: false, errors }
  // strip _meta before saving
  const cleaned = { ...merged }
  delete (cleaned as Record<string, unknown>)._meta
  return { ok: true, errors: [], content: cleaned as Content }
}

app.get('/api/admin/backup/export', async (c) => {
  if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
  const content = await readContent(c.env)
  const payload = {
    _meta: {
      schema_version: '1.0',
      project: 'pandai-landing',
      exported_at: new Date().toISOString(),
      sections: Object.keys(content),
    },
    ...content,
  }
  return c.json(payload, 200, {
    'content-disposition': `attachment; filename="pandai-landing-backup-${new Date().toISOString().replace(/[:T]/g, '-').slice(0, 16)}.json"`,
    'content-type': 'application/json; charset=utf-8',
  })
})

app.post('/api/admin/backup/validate', bodyLimit({ maxSize: MAX_BACKUP_BYTES, onError: (c) => c.json({ error: 'حجم فایل بیش از ۲ مگابایت است.' }, 413) }), async (c) => {
  if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
  const body = await c.req.json().catch(() => null)
  const result = validateBackupContent(body)
  if (!result.ok) return c.json({ success: false, errors: result.errors }, 400)
  const current = await readContent(c.env)
  const diff = {
    faq: { before: current.faq.items.length, after: result.content!.faq.items.length },
    tiers: { before: current.pricing.tiers.length, after: result.content!.pricing.tiers.length },
    comparisonRows: { before: current.comparison.rows.length, after: result.content!.comparison.rows.length },
  }
  return c.json({ success: true, valid: true, diff, preview: { sections: Object.keys(result.content!) } })
})

app.post('/api/admin/backup/restore', bodyLimit({ maxSize: MAX_BACKUP_BYTES, onError: (c) => c.json({ error: 'حجم فایل بیش از ۲ مگابایت است.' }, 413) }), async (c) => {
  if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
  const body = await c.req.json().catch(() => null)
  const result = validateBackupContent(body)
  if (!result.ok || !result.content) return c.json({ success: false, errors: result.errors }, 400)
  // auto snapshot
  const current = await readContent(c.env)
  const snapshots = await readSnapshots(c.env)
  snapshots.push({ id: crypto.randomUUID(), label: 'auto-pre-restore', createdAt: new Date().toISOString(), content: current })
  await writeSnapshots(c.env, snapshots)
  await kvPutText(c.env, CONTENT_KEY, JSON.stringify(result.content))
  return c.json({ success: true, data: result.content })
})

app.get('/api/admin/backup/snapshots', async (c) => {
  if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
  const snapshots = await readSnapshots(c.env)
  return c.json({ success: true, data: snapshots.map((s) => ({ id: s.id, label: s.label, createdAt: s.createdAt })) })
})

app.get('/api/admin/backup/snapshots/:id', async (c) => {
  if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
  const id = c.req.param('id')
  const snapshots = await readSnapshots(c.env)
  const snap = snapshots.find((s) => s.id === id)
  if (!snap) return c.json({ error: 'اسنپ‌شات پیدا نشد.' }, 404)
  return c.json({ success: true, data: snap })
})

app.post('/api/admin/backup/rollback', smallBody, async (c) => {
  if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
  const body = await c.req.json<{ id?: unknown }>().catch(() => null)
  const id = typeof body?.id === 'string' ? body.id : ''
  if (!id) return c.json({ error: 'شناسهٔ اسنپ‌شات الزامی است.' }, 400)
  const snapshots = await readSnapshots(c.env)
  const snap = snapshots.find((s) => s.id === id)
  if (!snap) return c.json({ error: 'اسنپ‌شات پیدا نشد.' }, 404)
  await kvPutText(c.env, CONTENT_KEY, JSON.stringify(snap.content))
  return c.json({ success: true, data: snap.content })
})

// ---------- Admin image upload ----------
app.post(
  '/api/admin/upload',
  bodyLimit({ maxSize: MAX_UPLOAD_BYTES + 1024, onError: (c) => c.json({ error: 'حجم تصویر بیشتر از ۴ مگابایت است.' }, 413) }),
  async (c) => {
    if (!(await isAdmin(c.env, c.req.raw))) return c.json({ error: 'ابتدا وارد شوید.' }, 401)
    const contentType = (c.req.header('content-type') || '').split(';')[0].trim().toLowerCase()
    if (!/^image\/(png|jpeg|webp|gif|svg\+xml)$/.test(contentType)) {
      return c.json({ error: 'فقط تصویر PNG، JPG، WebP، GIF یا SVG قابل بارگذاری است.' }, 400)
    }
    const buffer = await c.req.arrayBuffer()
    if (!buffer.byteLength || buffer.byteLength > MAX_UPLOAD_BYTES) {
      return c.json({ error: 'حجم تصویر باید بین ۱ بایت تا ۴ مگابایت باشد.' }, 400)
    }
    const id = crypto.randomUUID().replace(/-/g, '')
    const key = `${ASSET_PREFIX}${id}`
    await kvPutAsset(c.env, key, buffer, contentType)
    return c.json({ success: true, data: { url: `/api/assets/${id}`, contentType, size: buffer.byteLength } })
  },
)

app.get('/api/assets/:id', async (c) => {
  const id = c.req.param('id').replace(/[^a-zA-Z0-9]/g, '')
  if (!id) return c.json({ error: 'پیدا نشد.' }, 404)
  const asset = await kvGetAsset(c.env, `${ASSET_PREFIX}${id}`)
  if (!asset) return c.json({ error: 'پیدا نشد.' }, 404)
  // SVG assets keep their real type; uploaded images were validated on upload.
  const contentType = asset.contentType === 'application/octet-stream' ? 'image/png' : asset.contentType
  return new Response(asset.value, {
    status: 200,
    headers: {
      'content-type': contentType,
      'cache-control': 'public, max-age=31536000, immutable',
      'x-content-type-options': 'nosniff',
    },
  })
})

app.all('/api/*', (c) => c.json({ error: 'پیدا نشد.' }, 404))

// ---------- SEO files generated from the editable content ----------
app.get('/robots.txt', async (c) => {
  const content = await readContent(c.env)
  return new Response(buildRobotsTxt(content, new URL(c.req.url).origin), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300' },
  })
})

app.get('/sitemap.xml', async (c) => {
  const content = await readContent(c.env)
  return new Response(buildSitemapXml(content, new URL(c.req.url).origin), {
    headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300' },
  })
})

app.get('/llms.txt', async (c) => {
  const content = await readContent(c.env)
  return new Response(buildLlmsTxt(content, new URL(c.req.url).origin), {
    headers: { 'content-type': 'text/markdown; charset=utf-8', 'cache-control': 'public, max-age=300' },
  })
})

app.get('/verify-platform.txt', () =>
  new Response('gymzunkykt', {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300' },
  }),
)

// ---------- Static assets and SPA fallback ----------
app.all('*', async (c) => {
  const url = new URL(c.req.url)
  const response = await c.env.ASSETS.fetch(c.req.raw)
  const contentType = response.headers.get('content-type') || ''
  if (
    response.ok &&
    c.req.method === 'GET' &&
    contentType.includes('text/html') &&
    !url.pathname.startsWith('/admin') &&
    !url.pathname.startsWith('/api')
  ) {
    const content = await readContent(c.env)
    let html = injectHead(await response.text(), content, url.origin)
    html = html.replace('<div id="root"></div>', `<div id="root">${buildBodyContent(content)}</div>`)
    return new Response(html, {
      status: 200,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=0, must-revalidate',
      },
    })
  }
  return response
})

export default app
