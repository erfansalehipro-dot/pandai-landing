import { motion } from 'motion/react'
import { Sparkles } from 'lucide-react'
import type { ReactElement } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../lib/content'
import { cx } from '../lib/cx'

const visuals: Record<string, () => ReactElement> = {
  chat: ChatVisual,
  tools: ToolsVisual,
  class: ClassVisual,
  source: SourceVisual,
}

export function Features() {
  const content = useContent()
  const { features, display } = content
  return (
    <section id="features" className="scroll-mt-24 py-16 sm:py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow={features.eyebrow}
          title={features.title}
          description={features.description}
          style={display.sections.features}
        />
        <div className="mt-8 grid auto-rows-[260px] grid-cols-1 gap-4 sm:auto-rows-[300px] md:auto-rows-[320px] md:grid-cols-3">
          {features.items.map((item, i) => {
            const Visual = visuals[item.key]
            return (
              <Reveal key={item.key} delay={(i % 3) * 0.08} className={cx(item.span === 2 && 'md:col-span-2')}>
                <article className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-glow transition-shadow duration-300 hover:[--depth-edge:var(--color-line-strong)]">
                  <div className="relative flex-1 overflow-hidden bg-[#faf8fe]">
                    {item.image ? (
                      <img src={item.image} alt={item.imageAlt} className="size-full object-cover" loading="lazy" />
                    ) : Visual ? (
                      <Visual />
                    ) : null}
                  </div>
                  <div className="relative h-[92px] border-t border-line px-4 pt-3 sm:h-[100px] sm:px-6 sm:pt-4">
                    <h3 className="text-[16px] font-bold">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[13.5px] leading-[1.8] text-muted">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function ChatVisual() {
  return (
    <div className="absolute inset-0 p-4 pb-0 sm:p-6">
      <div className="depth relative flex h-[calc(100%+2px)] flex-col gap-2.5 overflow-hidden rounded-t-[16px] bg-surface p-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 items-center rounded-full bg-surface-2 px-2.5 text-[10px] text-accent">
            ریاضی پایه نهم · ۲۴ دانش‌آموز
          </span>
        </div>
        <div className="me-auto max-w-[85%] rounded-[12px] bg-surface-2 px-3 py-2 text-[11px] leading-[1.9] text-fg/90">
          برای فصل ۳ ریاضی نهم یک آزمون می‌خواهم.
        </div>
        <div className="ms-auto max-w-[92%] rounded-[12px] bg-composer px-3 py-2 text-[11px] leading-[1.9] text-fg/90">
          این کار را با آزمون‌ساز انجام می‌دهم. کلاس ریاضی نهم را در نظر می‌گیرم و چهار نوع سؤال را پیشنهاد می‌دهم.
          <span className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded-[6px] bg-white/80 px-1.5 py-0.5 text-[10px] text-accent">ابزار: آزمون‌ساز</span>
            <span className="rounded-[6px] bg-white/60 px-1.5 py-0.5 text-[10px] text-muted">یا پاسخ مستقیم در چت</span>
          </span>
        </div>
        <div className="mt-auto flex items-center gap-2 pb-1 text-[11px] text-faint">
          <Sparkles className="size-3.5 text-accent-2" />
          در حال تشخیص نیاز شما…
        </div>
      </div>
    </div>
  )
}

const tools = [
  { icon: '/icons/papers-text.svg', label: 'آزمون‌ساز' },
  { icon: '/icons/clipboard-list-check.svg', label: 'طرح درس روزانه' },
  { icon: '/icons/globe-stand.svg', label: 'ارائه درس' },
  { icon: '/icons/book-alt.svg', label: 'جزوه‌ساز' },
  { icon: '/icons/book-open-reader.svg', label: 'تکلیف‌ساز' },
  { icon: '/icons/users-group.svg', label: 'فعالیت کلاسی' },
  { icon: '/icons/file-text-edit.svg', label: 'تعدیل محتوا' },
]

function ToolsVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
      <ul className="flex w-full max-w-[250px] flex-col gap-1.5">
        {tools.map((tool, i) => (
          <motion.li
            key={tool.label}
            initial={{ opacity: 0, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.35 }}
            className="depth relative flex h-8 items-center gap-2.5 rounded-[11px] bg-surface px-3 text-[11.5px]"
          >
            <img src={tool.icon} alt="" aria-hidden className="size-3.5 shrink-0" />
            {tool.label}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

const classFields = [
  ['کلاس', 'ریاضی پایه نهم'],
  ['دانش‌آموز', '۲۴ نفر'],
  ['سطح کلاس', 'متوسط'],
  ['درس', 'فصل ۳: عبارت‌های جبری'],
]

function ClassVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
      <dl className="depth relative w-full max-w-[240px] divide-y divide-line rounded-[14px] bg-surface px-4 py-1 text-[12px]">
        {classFields.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-faint">{label}</dt>
            <dd className="truncate font-medium text-accent">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

const files = [
  { name: 'فصل ۳.pdf', meta: 'PDF · صفحه ۲۴ تا ۴۱' },
  { name: 'ارائه درس.pptx', meta: 'PPTX · اسلاید ۱ تا ۱۸' },
  { name: 'جزوه.docx', meta: 'DOCX · کل فایل' },
  { name: 'خروجی نهایی', meta: 'Word · PDF · پیش‌نمایش' },
]

function SourceVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
      <div className="grid w-full max-w-[520px] grid-cols-2 gap-3">
        {files.map((file, i) => (
          <div
            key={file.name}
            className="depth relative flex items-center gap-3 rounded-[14px] bg-surface px-4 py-3.5 animate-float"
            style={{ animationDelay: `${i * 0.4}s` }}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-surface-2 text-accent">
              <img src={i === 3 ? '/icons/download.svg' : '/icons/file-text.svg'} alt="" aria-hidden className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-medium text-fg/90">{file.name}</p>
              <p className="mt-0.5 truncate text-[10.5px] text-faint">{file.meta}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
