import { useRef, useState, type ChangeEvent } from 'react'

export type UploadFn = (file: File) => Promise<string>

const labels: Record<string, string> = {
  title: 'عنوان',
  description: 'توضیح',
  eyebrow: 'برچسب بالای عنوان',
  items: 'آیتم‌ها',
  label: 'برچسب',
  href: 'پیوند',
  q: 'پرسش',
  a: 'پاسخ',
  name: 'نام',
  monthly: 'قیمت کل بسته (تومان)',
  slug: 'شناسه (slug)',
  duration_months: 'تعداد ماه',
  credits_label: 'برچسب اعتبار',
  price_irr: 'قیمت (تومان)',
  discount_percent: 'تخفیف (درصد)',
  is_free: 'رایگان',
  is_featured: 'پیشنهاد ویژه',
  badge_text: 'متن برچسب',
  enabled: 'فعال',
  months: 'تعداد ماه',
  credits: 'اعتبار',
  discount: 'تخفیف (درصد)',
  features: 'ویژگی‌ها',
  cta: 'متن دکمه',
  popular: 'پیشنهاد ویژه',
  value: 'عدد',
  icon: 'آیکون',
  image: 'تصویر',
  imageAlt: 'متن جایگزین تصویر (alt)',
  span: 'عرض کارت (۱ یا ۲)',
  key: 'شناسه فنی',
  text: 'متن',
  sub: 'زیرنویس',
  badge: 'برچسب کوچک',
  highlight: 'کلمه رنگی عنوان',
  primary: 'دکمه اصلی',
  secondary: 'دکمه دوم',
  footnote: 'توضیح زیر دکمه‌ها',
  media: 'تصویر هیرو',
  src: 'نشانی تصویر',
  alt: 'متن جایگزین تصویر (alt)',
  title2: 'خط دوم عنوان',
  logosTitle: 'عنوان بالای نوار نشان‌ها',
  logos: 'نشان‌ها و ابزارها',
  steps: 'مراحل',
  tabs: 'تب‌ها',
  objections: 'پرسش‌های پیش از شروع',
  pricing: 'تعرفه‌ها',
  faq: 'پرسش‌های پرتکرار',
  footer: 'فوتر',
  columns: 'ستون‌ها',
  links: 'پیوندها',
  blurb: 'توضیح کوتاه',
  legal: 'متن کپی‌رایت',
  nav: 'نوار بالا',
  brand: 'برند',
  tagline: 'شعار',
  signIn: 'دکمه ورود',
  appUrl: 'نشانی محصول',
  popularLabel: 'برچسب پلن پیشنهادی',
  currency: 'واحد پول',
  freeLabel: 'متن رایگان',
  freeNote: 'توضیح پلن رایگان',
  creditNote: 'یادداشت زیر تعرفه‌ها',
  tiers: 'پلن‌ها',
  note: 'یادداشت',
  button: 'متن دکمه',
  greeting: 'سلام',
  greetingName: 'نام مخاطب',
  greetingLine2: 'خط دوم خوش‌آمد',
  greetingSub: 'زیرنویس خوش‌آمد',
  creditBadge: 'نشان اعتبار',
  planBadge: 'نشان پلن',
  composerText: 'متن داخل چت‌باکس',
  classLabel: 'متن انتخاب کلاس',
  disclaimer: 'جمله پایین صفحه',
  recentChats: 'گفتگوهای اخیر',
  tools: 'ابزارهای ماکت',
  windowTitle: 'عنوان پنجره',
  siteName: 'نام سایت',
  keywords: 'کلیدواژه‌ها',
  canonical: 'نشانی اصلی (canonical)',
  siteUrl: 'نشانی سایت (site_url)',
  featureList: 'لیست قابلیت‌ها',
  operatingSystem: 'سیستم‌عامل‌ها',
  robots: 'دستور robots',
  ogImage: 'تصویر اشتراک‌گذاری (og:image)',
  locale: 'زبان و منطقه',
  organization: 'اطلاعات سازمان',
  email: 'ایمیل',
  phone: 'تلفن',
  sameAs: 'شبکه‌های اجتماعی (نشانی کامل)',
  comparison: 'جدول مقایسه',
  rows: 'ردیف‌ها',
  url: 'نشانی',
  logo: 'لوگو',
  logoRaster: 'لوگوی رستر (PNG/WebP)',
  llms: 'راهنمای هوش مصنوعی (llms.txt)',
  summary: 'خلاصه محصول',
  audience: 'مخاطب',
  notes: 'نکته‌های مهم',
  metrics: 'آمار',
  suffix: 'پسوند',
  decimals: 'تعداد اعشار',
}

const longKeys = /description|note|blurb|summary|a$|text|disclaimer|sub|composerText|notes|legal|audience/i

function labelFor(key: string): string {
  return labels[key] ?? key
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v)
}

function isMedia(v: unknown): v is { src: string; alt: string } {
  if (!isPlainObject(v)) return false
  const keys = Object.keys(v)
  return keys.length === 2 && keys.includes('src') && keys.includes('alt')
}

function ImagePreview({ src }: { src: string }) {
  if (!src) return null
  return (
    <img
      src={src}
      alt=""
      className="h-16 max-w-[180px] rounded-[10px] border border-line bg-surface-2 object-contain p-1"
    />
  )
}

export function ImageUrlField({
  value,
  onChange,
  onUpload,
  label,
}: {
  value: string
  onChange: (next: string) => void
  onUpload: UploadFn
  label: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function pick(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setBusy(true)
    setError('')
    try {
      onChange(await onUpload(file))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'بارگذاری ناموفق بود.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[12px] font-medium text-muted">{label}</span>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          dir="ltr"
          placeholder="/icons/... یا نشانی کامل"
          className="min-w-[200px] flex-1 rounded-[10px] border border-line bg-surface px-3 py-2 text-[12.5px] outline-none focus:border-line-strong"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="rounded-[10px] bg-surface-2 px-3 py-2 text-[12px] font-medium text-accent hover:bg-raised disabled:opacity-50"
        >
          {busy ? 'در حال بارگذاری…' : 'بارگذاری تصویر'}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="rounded-[10px] px-2 py-2 text-[12px] text-muted hover:text-accent"
          >
            حذف
          </button>
        )}
        <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden onChange={pick} />
      </div>
      <ImagePreview src={value} />
      {error && <span className="text-[11.5px] text-red-600">{error}</span>}
    </div>
  )
}

function MediaField({
  value,
  onChange,
  onUpload,
  label,
}: {
  value: { src: string; alt: string }
  onChange: (next: { src: string; alt: string }) => void
  onUpload: UploadFn
  label: string
}) {
  return (
    <div className="flex flex-col gap-2 rounded-[12px] border border-line bg-surface-2/40 p-3">
      <ImageUrlField value={value.src} onChange={(src) => onChange({ ...value, src })} onUpload={onUpload} label={`${label} — تصویر`} />
      <label className="flex flex-col gap-1">
        <span className="text-[12px] font-medium text-muted">متن جایگزین تصویر (alt)</span>
        <input
          value={value.alt}
          onChange={(event) => onChange({ ...value, alt: event.target.value })}
          className="rounded-[10px] border border-line bg-surface px-3 py-2 text-[12.5px] outline-none focus:border-line-strong"
        />
      </label>
    </div>
  )
}

function TextField({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string
  value: string
  onChange: (next: string) => void
  multiline: boolean
}) {
  const base =
    'w-full rounded-[10px] border border-line bg-surface px-3 py-2 text-[12.5px] leading-[1.9] outline-none transition-colors focus:border-line-strong'
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[12px] font-medium text-muted">{label}</span>
      {multiline ? (
        <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={Math.min(6, Math.max(2, Math.ceil(value.length / 70)))} className={base} />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} className={base} />
      )}
    </label>
  )
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (next: number) => void }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[12px] font-medium text-muted">{label}</span>
      <input
        type="number"
        value={Number.isFinite(value) ? value : ''}
        onChange={(event) => onChange(event.target.value === '' ? 0 : Number(event.target.value))}
        className="w-full rounded-[10px] border border-line bg-surface px-3 py-2 text-[12.5px] tabular-nums outline-none focus:border-line-strong"
      />
    </label>
  )
}

function ArrayField({
  label,
  value,
  onChange,
  onUpload,
  path,
}: {
  label: string
  value: unknown[]
  onChange: (next: unknown[]) => void
  onUpload: UploadFn
  path: string
}) {
  const move = (index: number, delta: number) => {
    const target = index + delta
    if (target < 0 || target >= value.length) return
    const next = [...value]
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }
  const remove = (index: number) => onChange(value.filter((_, i) => i !== index))
  const add = () => {
    const last = value[value.length - 1]
    if (isPlainObject(last)) onChange([...value, structuredClone(last)])
    else onChange([...value, ''])
  }
  const allPrimitive = value.every((item) => !isPlainObject(item) && typeof item !== 'object')

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-semibold text-fg">{label}</span>
        <span className="text-[11px] text-faint">{value.length} مورد</span>
      </div>
      <div className="flex flex-col gap-2">
        {value.map((item, index) => (
          <div key={index} className="rounded-[12px] border border-line bg-surface p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10.5px] font-medium text-accent">
                {labelFor(label.replace(/ها$/, ''))} {index + 1}
              </span>
              <span className="flex items-center gap-1">
                <button type="button" onClick={() => move(index, -1)} disabled={index === 0} className="rounded-[8px] px-2 py-1 text-[11px] text-muted hover:bg-surface-2 disabled:opacity-30" aria-label="انتقال به بالا">
                  ↑
                </button>
                <button type="button" onClick={() => move(index, 1)} disabled={index === value.length - 1} className="rounded-[8px] px-2 py-1 text-[11px] text-muted hover:bg-surface-2 disabled:opacity-30" aria-label="انتقال به پایین">
                  ↓
                </button>
                <button type="button" onClick={() => remove(index)} className="rounded-[8px] px-2 py-1 text-[11px] text-red-600 hover:bg-red-50" aria-label="حذف">
                  حذف
                </button>
              </span>
            </div>
            {allPrimitive ? (
              <input
                value={String(item ?? '')}
                onChange={(event) => {
                  const next = [...value]
                  next[index] = event.target.value
                  onChange(next)
                }}
                className="w-full rounded-[10px] border border-line bg-surface px-3 py-2 text-[12.5px] outline-none focus:border-line-strong"
              />
            ) : (
              <Field
                label=""
                value={item}
                onChange={(next) => {
                  const copy = [...value]
                  copy[index] = next
                  onChange(copy)
                }}
                onUpload={onUpload}
                path={`${path}.${index}`}
              />
            )}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={add}
        className="self-start rounded-[10px] border border-dashed border-line-strong px-3 py-1.5 text-[12px] font-medium text-accent hover:bg-surface-2"
      >
        + افزودن مورد
      </button>
    </div>
  )
}

export function Field({
  label,
  value,
  onChange,
  onUpload,
  path,
}: {
  label: string
  value: unknown
  onChange: (next: unknown) => void
  onUpload: UploadFn
  path: string
}) {
  if (value === null || value === undefined) return null

  if (typeof value === 'boolean') {
    return (
      <label className="flex items-center gap-2 rounded-[10px] border border-line bg-surface px-3 py-2 text-[12.5px]">
        <input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} className="size-4 accent-[#160548]" />
        {label}
      </label>
    )
  }

  if (typeof value === 'number') {
    return <NumberField label={label} value={value} onChange={onChange} />
  }

  if (typeof value === 'string') {
    const lastKey = path.split('.').pop() || ''
    if (lastKey === 'image' || lastKey === 'icon') {
      return <ImageUrlField value={value} onChange={onChange} onUpload={onUpload} label={label} />
    }
    return <TextField label={label} value={value} onChange={onChange} multiline={longKeys.test(lastKey) || value.length > 70 || value.includes('\n')} />
  }

  if (Array.isArray(value)) {
    return <ArrayField label={label} value={value} onChange={onChange} onUpload={onUpload} path={path} />
  }

  if (isMedia(value)) {
    return <MediaField label={label} value={value} onChange={onChange} onUpload={onUpload} />
  }

  if (isPlainObject(value)) {
    return (
      <div className="flex flex-col gap-3">
        {label && <span className="text-[12px] font-semibold text-fg">{label}</span>}
        <div className="grid gap-3 sm:grid-cols-2">
          {Object.entries(value).map(([key, child]) => (
            <div key={key} className={isPlainObject(child) || Array.isArray(child) ? 'sm:col-span-2' : ''}>
              <Field label={labelFor(key)} value={child} onChange={(next) => onChange({ ...value, [key]: next })} onUpload={onUpload} path={`${path}.${key}`} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return null
}
