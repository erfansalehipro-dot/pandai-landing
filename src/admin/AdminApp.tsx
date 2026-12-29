import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react'

import { defaultContent, type Content, type HeadingLevel, type SectionStyle } from '../content'
import { mergeContent } from '../lib/merge'
import { buildJsonLd, seoChecks } from '../lib/seo'
import { Field, type UploadFn } from './fields'

type TabKey =
  | 'seo'
  | 'hero'
  | 'mock'
  | 'logos'
  | 'features'
  | 'steps'
  | 'showcase'
  | 'metrics'
  | 'objections'
  | 'pricing'
  | 'faq'
  | 'cta'
  | 'navFooter'
  | 'brand'

interface TabDef {
  key: TabKey
  label: string
  group: string
  styleKey?: keyof Content['display']['sections']
}

const TABS: TabDef[] = [
  { key: 'seo', label: 'سئو و هوش مصنوعی', group: 'کلی' },
  { key: 'brand', label: 'برند و نشانی محصول', group: 'کلی' },
  { key: 'hero', label: 'هیرو (بالای صفحه)', group: 'بخش‌های صفحه', styleKey: 'hero' },
  { key: 'mock', label: 'ماکت صفحه خانه', group: 'بخش‌های صفحه' },
  { key: 'logos', label: 'نوار ابزارها و پایه‌ها', group: 'بخش‌های صفحه', styleKey: 'logos' },
  { key: 'features', label: 'امکانات', group: 'بخش‌های صفحه', styleKey: 'features' },
  { key: 'steps', label: 'چطور کار می‌کند', group: 'بخش‌های صفحه', styleKey: 'steps' },
  { key: 'showcase', label: 'نمایش محصول', group: 'بخش‌های صفحه', styleKey: 'showcase' },
  { key: 'metrics', label: 'آمار', group: 'بخش‌های صفحه' },
  { key: 'objections', label: 'چرا پندای؟', group: 'بخش‌های صفحه', styleKey: 'objections' },
  { key: 'pricing', label: 'تعرفه‌ها و قیمت‌ها', group: 'بخش‌های صفحه', styleKey: 'pricing' },
  { key: 'faq', label: 'پرسش‌های پرتکرار', group: 'بخش‌های صفحه', styleKey: 'faq' },
  { key: 'cta', label: 'دعوت پایانی', group: 'بخش‌های صفحه', styleKey: 'cta' },
  { key: 'navFooter', label: 'نوار بالا و فوتر', group: 'بخش‌های صفحه' },
]

const LEVELS: { value: HeadingLevel; label: string }[] = [
  { value: 'h1', label: 'H1 — اصلی‌ترین عنوان صفحه' },
  { value: 'h2', label: 'H2 — عنوان بخش' },
  { value: 'h3', label: 'H3 — زیرعنوان' },
  { value: 'h4', label: 'H4 — عنوان کوچک' },
  { value: 'p', label: 'P — متن ساده (بدون هدینگ)' },
]

function sliceOf(content: Content, key: TabKey): unknown {
  switch (key) {
    case 'hero':
      return { ...content.hero, mock: undefined }
    case 'mock':
      return content.hero.mock
    case 'logos':
      return { logosTitle: content.logosTitle, logos: content.logos }
    case 'navFooter':
      return { nav: content.nav, footer: content.footer }
    case 'brand':
      return { appUrl: content.appUrl, brand: content.brand }
    default:
      return content[key]
  }
}

function updateSlice(content: Content, key: TabKey, value: unknown): Content {
  const v = value as Record<string, unknown>
  switch (key) {
    case 'hero': {
      const { mock: _mock, ...rest } = v
      return { ...content, hero: { ...(rest as unknown as Content['hero']), mock: content.hero.mock } }
    }
    case 'mock':
      return { ...content, hero: { ...content.hero, mock: v as unknown as Content['hero']['mock'] } }
    case 'logos':
      return { ...content, logosTitle: String(v.logosTitle ?? ''), logos: (v.logos as Content['logos']) ?? [] }
    case 'navFooter':
      return { ...content, nav: v.nav as Content['nav'], footer: v.footer as Content['footer'] }
    case 'brand':
      return { ...content, appUrl: String(v.appUrl ?? ''), brand: v.brand as Content['brand'] }
    default:
      return { ...content, [key]: value } as Content
  }
}

function TypographyPanel({
  style,
  onChange,
  isHero,
}: {
  style: SectionStyle
  onChange: (next: SectionStyle) => void
  isHero: boolean
}) {
  return (
    <section className="rounded-card border border-line bg-surface p-5 shadow-glow">
      <h3 className="text-[14px] font-bold">تایپوگرافی و سطح هدینگ</h3>
      <p className="mt-1 text-[12px] leading-[1.9] text-muted">
        سطح هدینگ این بخش و اندازه عنوان و متن آن را تعیین کنید. برای سئو، در کل صفحه فقط یک H1 باشد.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1.5">
          <span className="text-[12px] font-medium text-muted">نوع هدینگ</span>
          <select
            value={style.headingLevel}
            onChange={(event) => onChange({ ...style, headingLevel: event.target.value as HeadingLevel })}
            className="rounded-[10px] border border-line bg-surface px-3 py-2 text-[12.5px]"
          >
            {LEVELS.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-[12px] font-medium text-muted">اندازه عنوان (پیکسل در دسکتاپ)</span>
          <input
            type="number"
            min={isHero ? 32 : 20}
            max={isHero ? 96 : 72}
            value={style.headingSize}
            onChange={(event) => onChange({ ...style, headingSize: Number(event.target.value) || 0 })}
            className="rounded-[10px] border border-line bg-surface px-3 py-2 text-[12.5px] tabular-nums"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-[12px] font-medium text-muted">اندازه متن (پیکسل در دسکتاپ)</span>
          <input
            type="number"
            min={11}
            max={28}
            value={style.bodySize}
            onChange={(event) => onChange({ ...style, bodySize: Number(event.target.value) || 0 })}
            className="rounded-[10px] border border-line bg-surface px-3 py-2 text-[12.5px] tabular-nums"
          />
        </label>
      </div>
    </section>
  )
}

function SeoPanel({
  content,
  onChange,
  onUpload,
}: {
  content: Content
  onChange: (next: Content) => void
  onUpload: UploadFn
}) {
  const checks = useMemo(() => seoChecks(content), [content])
  const passed = checks.filter((check) => check.ok).length
  const score = Math.round((passed / checks.length) * 100)
  const jsonLd = useMemo(() => JSON.stringify(buildJsonLd(content, content.seo.canonical), null, 2), [content])

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-card border border-line bg-surface p-5 shadow-glow">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[15px] font-bold">سلامت سئو</h3>
            <p className="mt-1 text-[12px] text-muted">امتیاز بر پایه بررسی‌های استاندارد سئوی داخلی و بهینه‌سازی برای موتورهای هوش مصنوعی</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-40 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${score}%` }} />
            </div>
            <span className="text-[20px] font-extrabold tabular-nums text-accent">{score}٪</span>
          </div>
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {checks.map((check) => (
            <li key={check.label} className="flex items-start gap-2 rounded-[12px] border border-line bg-surface-2/40 px-3 py-2 text-[12px]">
              <span
                className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                  check.ok ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}
              >
                {check.ok ? '✓' : '!'}
              </span>
              <span className="flex-1">
                <span className="block font-medium text-fg">{check.label}</span>
                <span className="mt-0.5 block text-[11px] text-faint">{check.hint}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-[12px]">
          <a href="/robots.txt" target="_blank" rel="noreferrer" className="rounded-[10px] bg-surface-2 px-3 py-1.5 font-medium text-accent hover:bg-raised">
            robots.txt
          </a>
          <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="rounded-[10px] bg-surface-2 px-3 py-1.5 font-medium text-accent hover:bg-raised">
            sitemap.xml
          </a>
          <a href="/llms.txt" target="_blank" rel="noreferrer" className="rounded-[10px] bg-surface-2 px-3 py-1.5 font-medium text-accent hover:bg-raised">
            llms.txt
          </a>
          <span className="text-faint">این فایل‌ها از همین محتوا ساخته می‌شوند و پس از ذخیره به‌روز می‌شوند.</span>
        </div>
      </section>

      <section className="rounded-card border border-line bg-surface p-5 shadow-glow">
        <h3 className="text-[14px] font-bold">اطلاعات صفحه برای گوگل و شبکه‌های اجتماعی</h3>
        <div className="mt-4">
          <Field label="سئو" value={content.seo} onChange={(next) => onChange({ ...content, seo: next as Content['seo'] })} onUpload={onUpload} path="seo" />
        </div>
      </section>

      <details className="rounded-card border border-line bg-surface p-5 shadow-glow">
        <summary className="cursor-pointer text-[14px] font-bold">داده ساختاریافته (JSON-LD)</summary>
        <p className="mt-2 text-[12px] leading-[1.9] text-muted">
          این داده‌ها (سازمان، وب‌سایت، نرم‌افزار آموزشی با پلن‌ها و پرسش‌های پرتکرار) در سر صفحه تزریق می‌شوند تا گوگل و دستیارهای هوش مصنوعی محصول را درست بشناسند.
        </p>
        <pre dir="ltr" className="mt-3 max-h-[340px] overflow-auto rounded-[12px] bg-surface-2 p-3 text-[11px] leading-[1.7]">
          {jsonLd}
        </pre>
      </details>
    </div>
  )
}

export function AdminApp() {
  const [authed, setAuthed] = useState<boolean | null>(null)
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [content, setContent] = useState<Content>(defaultContent)
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ text: string; kind: 'ok' | 'error' } | null>(null)
  const [active, setActive] = useState<TabKey>('seo')
  const [loading, setLoading] = useState(false)
  const toastTimer = useRef<number | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const notify = useCallback((text: string, kind: 'ok' | 'error' = 'ok') => {
    setToast({ text, kind })
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3200)
  }, [])

  useEffect(() => {
    fetch('/api/admin/session')
      .then((response) => response.json())
      .then((raw: unknown) => {
        const body = raw as { data?: { authenticated?: boolean } }
        setAuthed(!!body?.data?.authenticated)
      })
      .catch(() => setAuthed(false))
  }, [])

  const loadContent = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/admin/content')
      if (!response.ok) {
        setAuthed(false)
        return
      }
      const body = (await response.json()) as { data: Content }
      setContent(mergeContent(defaultContent, body.data))
      setDirty(false)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (authed) void loadContent()
  }, [authed, loadContent])

  useEffect(() => {
    if (!dirty) return
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [dirty])

  async function login(event: FormEvent) {
    event.preventDefault()
    setLoginError('')
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    if (response.ok) {
      setPassword('')
      setAuthed(true)
    } else {
      const body = (await response.json().catch(() => null)) as { error?: string } | null
      setLoginError(body?.error ?? 'ورود ناموفق بود.')
    }
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    setAuthed(false)
    setContent(defaultContent)
    setDirty(false)
  }

  function edit(next: Content) {
    setContent(next)
    setDirty(true)
  }

  const upload: UploadFn = useCallback(async (file: File) => {
    const response = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: { 'Content-Type': file.type || 'application/octet-stream' },
      body: file,
    })
    const body = (await response.json().catch(() => null)) as { data?: { url?: string }; error?: string } | null
    if (!response.ok || !body?.data?.url) throw new Error(body?.error ?? 'بارگذاری تصویر ناموفق بود.')
    return body.data.url
  }, [])

  async function save() {
    setSaving(true)
    try {
      const response = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      })
      const body = (await response.json().catch(() => null)) as { data?: Content; error?: string } | null
      if (!response.ok || !body?.data) throw new Error(body?.error ?? 'ذخیره ناموفق بود.')
      setContent(mergeContent(defaultContent, body.data))
      setDirty(false)
      notify('تغییرات ذخیره شد و صفحه اصلی به‌روز شد.')
    } catch (error) {
      notify(error instanceof Error ? error.message : 'ذخیره ناموفق بود.', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function reset() {
    if (!window.confirm('همه تغییرات به حالت اولیه برگردد؟')) return
    const response = await fetch('/api/admin/reset', { method: 'POST' })
    const body = (await response.json().catch(() => null)) as { data?: Content } | null
    if (response.ok && body?.data) {
      setContent(mergeContent(defaultContent, body.data))
      setDirty(false)
      notify('محتوا به حالت اولیه برگشت.')
    } else {
      notify('بازنشانی ناموفق بود.', 'error')
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'pandai-landing-content.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  function importJson(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    file.text().then((text) => {
      try {
        const parsed = JSON.parse(text) as Partial<Content>
        edit(mergeContent(defaultContent, parsed))
        notify('فایل پشتیبان بارگذاری شد. برای اعمال، ذخیره کنید.')
      } catch {
        notify('فایل JSON معتبر نیست.', 'error')
      }
    })
  }

  if (authed === null) {
    return (
      <div className="grid min-h-screen place-items-center bg-bg text-[14px] text-muted">در حال بررسی وضعیت ورود…</div>
    )
  }

  if (!authed) {
    return (
      <div className="grid min-h-screen place-items-center bg-bg px-5">
        <form onSubmit={login} className="depth relative w-full max-w-[380px] rounded-card bg-surface p-7 shadow-glow">
          <img src="/logo.svg" alt="پندای" className="h-11 w-auto" />
          <h1 className="mt-5 text-[20px] font-extrabold">پنل مدیریت لندینگ</h1>
          <p className="mt-1 text-[12.5px] leading-[1.9] text-muted">برای ویرایش متن‌ها، قیمت‌ها، تصاویر و تنظیمات سئو وارد شوید.</p>
          <label className="mt-5 flex flex-col gap-1.5">
            <span className="text-[12.5px] font-medium text-muted">رمز عبور مدیریت</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoFocus
              required
              className="rounded-[12px] border border-line bg-surface px-3 py-2.5 text-[14px] outline-none focus:border-line-strong"
            />
          </label>
          {loginError && <p className="mt-2 text-[12.5px] text-red-600">{loginError}</p>}
          <button type="submit" className="mt-5 h-11 w-full rounded-control bg-accent text-[14px] font-medium text-white hover:bg-accent-dark">
            ورود به پنل
          </button>
          <a href="/" className="mt-4 block text-center text-[12.5px] text-muted hover:text-accent">
            بازگشت به صفحه اصلی
          </a>
        </form>
      </div>
    )
  }

  const activeTab = TABS.find((tab) => tab.key === active) ?? TABS[0]
  const style = activeTab.styleKey ? content.display.sections[activeTab.styleKey] : null
  const groups = Array.from(new Set(TABS.map((tab) => tab.group)))

  return (
    <div className="min-h-screen bg-bg pb-24">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-3 px-5 py-3">
          <a href="/" className="inline-flex items-center gap-2">
            <img src="/logo.svg" alt="پندای" className="h-8 w-auto" />
          </a>
          <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[11.5px] font-medium text-accent">پنل مدیریت لندینگ</span>
          <span className="flex-1" />
          {dirty && <span className="text-[12px] font-medium text-amber-700">تغییرات ذخیره‌نشده</span>}
          <button
            type="button"
            onClick={save}
            disabled={saving || !dirty}
            className="h-10 rounded-control bg-accent px-5 text-[13px] font-medium text-white transition-colors hover:bg-accent-dark disabled:opacity-40"
          >
            {saving ? 'در حال ذخیره…' : 'ذخیره تغییرات'}
          </button>
          <a href="/" target="_blank" rel="noreferrer" className="h-10 rounded-control border border-line bg-surface px-4 text-[13px] font-medium text-fg leading-10 hover:bg-surface-2">
            مشاهده سایت
          </a>
          <button type="button" onClick={logout} className="h-10 rounded-control px-3 text-[13px] text-muted hover:text-accent">
            خروج
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1240px] gap-6 px-5 py-6 lg:grid-cols-[250px_1fr]">
        <aside className="lg:sticky lg:top-[86px] lg:self-start">
          <nav className="depth relative flex flex-col gap-1 rounded-card bg-surface p-3 shadow-glow">
            {groups.map((group) => (
              <div key={group}>
                <p className="px-2 pb-1 pt-2 text-[11px] font-medium text-faint">{group}</p>
                {TABS.filter((tab) => tab.group === group).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActive(tab.key)}
                    className={`flex w-full items-center rounded-[11px] px-3 py-2 text-start text-[13px] transition-colors ${
                      active === tab.key ? 'bg-surface-2 font-semibold text-accent' : 'text-muted hover:bg-surface-2/60 hover:text-fg'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        <main className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-[22px] font-extrabold">{activeTab.label}</h1>
              <p className="mt-0.5 text-[12.5px] text-muted">تغییرات پس از «ذخیره تغییرات» روی صفحه اصلی اعمال می‌شود.</p>
            </div>
            {loading && <span className="text-[12px] text-faint">در حال بارگذاری…</span>}
          </div>

          {active === 'seo' ? (
            <SeoPanel content={content} onChange={edit} onUpload={upload} />
          ) : (
            <>
              {activeTab.styleKey && style && (
                <TypographyPanel
                  isHero={activeTab.styleKey === 'hero'}
                  style={style}
                  onChange={(next) =>
                    edit({
                      ...content,
                      display: {
                        ...content.display,
                        sections: { ...content.display.sections, [activeTab.styleKey!]: next },
                      },
                    })
                  }
                />
              )}
              <section className="depth relative rounded-card bg-surface p-5 shadow-glow">
                <Field
                  label={activeTab.label}
                  value={sliceOf(content, active)}
                  onChange={(next) => edit(updateSlice(content, active, next))}
                  onUpload={upload}
                  path={active}
                />
              </section>
              {active === 'brand' && (
                <section className="rounded-card border border-line bg-surface p-5 shadow-glow">
                  <h3 className="text-[14px] font-bold">پشتیبان‌گیری از محتوا</h3>
                  <p className="mt-1 text-[12px] leading-[1.9] text-muted">فایل JSON همه متن‌ها، قیمت‌ها و تنظیم‌های سئو را نگه می‌دارد.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" onClick={exportJson} className="rounded-[10px] bg-surface-2 px-3 py-2 text-[12.5px] font-medium text-accent hover:bg-raised">
                      دریافت فایل پشتیبان
                    </button>
                    <button type="button" onClick={() => fileRef.current?.click()} className="rounded-[10px] border border-line px-3 py-2 text-[12.5px] font-medium text-fg hover:bg-surface-2">
                      بارگذاری فایل پشتیبان
                    </button>
                    <input ref={fileRef} type="file" accept="application/json" hidden onChange={importJson} />
                    <button type="button" onClick={reset} className="ms-auto rounded-[10px] px-3 py-2 text-[12.5px] font-medium text-red-600 hover:bg-red-50">
                      بازگشت به محتوای اولیه
                    </button>
                  </div>
                </section>
              )}
            </>
          )}
        </main>
      </div>

      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-2.5 text-[13px] font-medium shadow-glow ${
            toast.kind === 'ok' ? 'bg-accent text-white' : 'bg-red-600 text-white'
          }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  )
}
