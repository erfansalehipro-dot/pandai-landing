import { AnimatePresence, motion } from 'motion/react'
import { Check, Download, FileText, Sparkles } from 'lucide-react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../lib/content'
import { cx } from '../lib/cx'

export function Showcase() {
  const { showcase, display } = useContent()
  const [active, setActive] = useState(showcase.tabs[0]?.key ?? 'chat')
  const activeTab = showcase.tabs.find((tab) => tab.key === active) ?? showcase.tabs[0]
  return (
    <section id="showcase" className="scroll-mt-24 border-t border-line py-16 sm:py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} style={display.sections.showcase} align="left" />

        {/* Mobile: segmented control (2x2) + preview card + description */}
        <div className="mt-6 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {showcase.tabs.map((tab) => {
              const isActive = tab.key === active
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActive(tab.key)}
                  aria-pressed={isActive}
                  className={cx(
                    'rounded-xl px-3 py-2.5 text-[13px] font-bold transition-colors',
                    isActive ? 'bg-accent text-white shadow-[0_8px_20px_-12px_rgb(22_5_72/0.5)]' : 'bg-surface-2 text-muted hover:bg-surface-2/80',
                  )}
                >
                  {tab.title}
                </button>
              )
            })}
          </div>
          <div className="depth relative mt-6 overflow-hidden rounded-card bg-surface shadow-glow">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#faf8fe] p-4"
              >
                {activeTab?.image ? (
                  <img src={activeTab.image} alt={activeTab.imageAlt} className="size-full rounded-[14px] object-cover" loading="lazy" />
                ) : active === 'chat' ? (
                  <ChatPanel />
                ) : active === 'tools' ? (
                  <ToolsPanel />
                ) : active === 'exam' ? (
                  <ExamPanel />
                ) : (
                  <RefinePanel />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          {activeTab?.description && (
            <p className="mt-3 text-[13px] leading-[1.8] text-muted">{activeTab.description}</p>
          )}
        </div>

        {/* Desktop: tabs list + preview */}
        <div className="mt-8 hidden gap-8 lg:grid lg:grid-cols-[320px_1fr] lg:gap-12">
          <Reveal>
            <ul className="flex flex-col gap-1">
              {showcase.tabs.map((tab) => {
                const isActive = tab.key === active
                return (
                  <li key={tab.key}>
                    <button
                      type="button"
                      onClick={() => setActive(tab.key)}
                      aria-pressed={isActive}
                      className={cx(
                        'relative w-full rounded-card-sm px-4 py-3 text-start transition-colors sm:px-5 sm:py-4',
                        isActive ? 'depth bg-surface' : 'hover:bg-surface-2/60',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="showcase-active"
                          className="depth absolute inset-0 rounded-card-sm"
                          transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                        />
                      )}
                      <span className={cx('relative block text-[16px] font-bold', isActive ? 'text-accent' : 'text-muted')}>
                        {tab.title}
                      </span>
                      <span
                        className="relative mt-1 block leading-[1.85] text-muted"
                        style={{ fontSize: `clamp(13px, 2.2vw, ${display.sections.showcase.bodySize}px)` }}
                      >
                        {tab.description}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="depth relative aspect-[16/10] overflow-hidden rounded-card bg-surface shadow-glow">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.99 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 overflow-y-auto bg-[#faf8fe] p-5 sm:p-7"
                >
                  {activeTab?.image ? (
                    <img src={activeTab.image} alt={activeTab.imageAlt} className="size-full rounded-[14px] object-cover" loading="lazy" />
                  ) : active === 'chat' ? (
                    <ChatPanel />
                  ) : active === 'tools' ? (
                    <ToolsPanel />
                  ) : active === 'exam' ? (
                    <ExamPanel />
                  ) : (
                    <RefinePanel />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

const thread = [
  { role: 'user', text: 'برای فصل ۳ ریاضی پایه نهم، ۱۰ سؤال چهارگزینه‌ای می‌خواهم.' },
  {
    role: 'assistant',
    text: 'این کار را با آزمون‌ساز انجام می‌دهم. کلاس: ریاضی پایه نهم، ۲۴ دانش‌آموز، سطح متوسط. پاسخ‌نامه را هم اضافه کنم؟',
    tag: 'ابزار پیشنهادی: آزمون‌ساز',
  },
  { role: 'user', text: 'بله، با پاسخ‌نامه.' },
  {
    role: 'assistant',
    text: 'آزمون آماده شد؛ نسخه ۱ با ۱۰ سؤال، پاسخ‌نامه و جدول بارم‌بندی.',
    tag: 'خروجی: Word، PDF',
  },
] as const

function ChatPanel() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      {thread.map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          className={cx(
            'relative max-w-[88%] rounded-[14px] px-4 py-2.5 text-[12px] leading-[1.95] sm:text-[13px]',
            m.role === 'user' ? 'me-auto bg-surface shadow-[0_6px_18px_-14px_rgb(22_5_72/0.35)]' : 'ms-auto bg-composer',
          )}
        >
          <p>{m.text}</p>
          {'tag' in m && (
            <span className="mt-1.5 inline-flex items-center rounded-[6px] bg-white/80 px-1.5 py-0.5 text-[10px] text-accent">
              {m.tag}
            </span>
          )}
        </motion.div>
      ))}
      <div className="mt-auto flex items-center gap-2 rounded-[14px] border border-composer-border bg-composer px-4 py-2.5 text-[12px] text-muted">
        <Sparkles className="size-3.5 shrink-0 text-accent-2" />
        از پندای بپرس؛ یا فایلی را پیوست کن…
      </div>
    </div>
  )
}

const showcaseTools = [
  { icon: '/icons/papers-text.svg', name: 'آزمون‌ساز', note: 'چهار نوع سؤال، بارم و سطح دشواری، پاسخ‌نامه و جدول بارم' },
  { icon: '/icons/clipboard-list-check.svg', name: 'طرح درس روزانه', note: 'اهداف، جریان تدریس، فعالیت‌ها و ارزشیابی یک جلسه' },
  { icon: '/icons/globe-stand.svg', name: 'ارائه درس', note: 'اسلایدهای آماده برای تدریس در کلاس' },
  { icon: '/icons/book-alt.svg', name: 'جزوه‌ساز', note: 'جزوه درس با ساختار و صفحه‌آرایی قابل چاپ' },
  { icon: '/icons/book-open-reader.svg', name: 'تکلیف‌ساز', note: 'تکلیف تمرین‌محور متناسب با سطح کلاس' },
  { icon: '/icons/users-group.svg', name: 'فعالیت کلاسی', note: 'فعالیت گروهی و تعاملی برای یادگیری فعال' },
  { icon: '/icons/file-text-edit.svg', name: 'تعدیل محتوا', note: 'بازنویسی و ساده‌سازی متن برای پایه و سطح کلاس' },
]

function ToolsPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-[8px] bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-accent">هفت ابزار تخصصی</span>
        <span className="text-[11px] text-faint">هر ابزار یک ویزارد مرحله‌به‌مرحله دارد</span>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {showcaseTools.map((tool, i) => (
          <motion.li
            key={tool.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-start gap-2.5 rounded-[13px] bg-surface p-3 shadow-[0_8px_20px_-18px_rgb(22_5_72/0.45)]"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-surface-2">
              <img src={tool.icon} alt="" aria-hidden className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-[12.5px] font-semibold">{tool.name}</span>
              <span className="mt-0.5 block text-[11px] leading-[1.8] text-muted">{tool.note}</span>
            </span>
          </motion.li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
        {['Word', 'PDF', 'پیش‌نمایش'].map((format) => (
          <span key={format} className="inline-flex items-center gap-1.5 rounded-[8px] bg-surface px-2.5 py-1 shadow-[0_6px_14px_-12px_rgb(22_5_72/0.4)]">
            <FileText className="size-3" />
            {format}
          </span>
        ))}
      </div>
    </div>
  )
}

const questionTypes = [
  { label: 'جای‌خالی', count: '۴' },
  { label: 'صحیح / غلط', count: '۴' },
  { label: 'چهارگزینه‌ای', count: '۶' },
  { label: 'تشریحی', count: '۲' },
]

function ExamPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-[8px] bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-accent">آزمون‌ساز</span>
        <span className="text-[11px] text-faint">ریاضی پایه نهم · فصل ۳ · سطح متوسط</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {questionTypes.map((type) => (
          <div key={type.label} className="rounded-[12px] bg-surface p-3 shadow-[0_8px_20px_-18px_rgb(22_5_72/0.45)]">
            <p className="text-[10.5px] text-muted">{type.label}</p>
            <p className="mt-1 text-[18px] font-semibold">{type.count}</p>
          </div>
        ))}
      </div>
      <div className="flex-1 overflow-hidden rounded-[14px] bg-surface p-5 shadow-[0_8px_20px_-18px_rgb(22_5_72/0.45)]">
        <p className="text-[12px] font-medium">نمونه سؤال</p>
        <p className="mt-2 text-[12.5px] leading-[2] text-fg/80">
          اگر ‎۲x + ۵ = ۱۷‎ باشد، مقدار ‎x‎ کدام است؟ (تشریحی، ۲ نمره)
        </p>
        <p className="mt-3 text-[12px] leading-[2] text-muted">
          حاصل‌جمع بارم‌ها: ۲۰ نمره · پاسخ‌نامه تشریحی · جدول بارم‌بندی · سربرگ مدرسه
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {['Word', 'PDF', 'پیش‌نمایش'].map((format) => (
            <span key={format} className="inline-flex items-center gap-1.5 rounded-[8px] bg-surface-2 px-2.5 py-1 text-[10.5px] text-accent">
              <FileText className="size-3" />
              {format}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 text-[11px] text-faint">
        <Check className="size-3.5 text-emerald-600" />
        فایل منبع: PDF فصل ۳ (صفحه ۲۴ تا ۴۱)
      </div>
    </div>
  )
}

const edits = [
  { request: 'سؤال ۴ سخت‌تر باشد.', result: 'سؤال ۴ جایگزین شد.' },
  { request: 'بارم سؤال‌های تشریحی ۲ نمره شود.', result: 'بارم‌ها بازچینی شد؛ جمع آن ۲۰ ماند.' },
  { request: 'یک درسنامه یک‌صفحه‌ای هم اضافه کن.', result: 'درسنامه به نسخه ۳ اضافه شد.' },
]

function RefinePanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-[8px] bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-accent">آزمون فصل ۳</span>
        <span className="ms-auto flex items-center gap-1.5 text-[10.5px] text-faint">
          <Download className="size-3.5" />
          نسخه ۳ · Word و PDF
        </span>
      </div>
      <div className="flex gap-2 rounded-[12px] bg-surface p-3 text-[10.5px] text-muted shadow-[0_8px_20px_-18px_rgb(22_5_72/0.45)]">
        {['نسخه ۱', 'نسخه ۲', 'نسخه ۳'].map((version, i) => (
          <span
            key={version}
            className={cx('rounded-[8px] px-2 py-1', i === 2 ? 'bg-surface-2 font-medium text-accent' : 'bg-surface-2/50')}
          >
            {version}
          </span>
        ))}
      </div>
      <ul className="flex flex-col gap-2.5">
        {edits.slice(0, 2).map((edit, i) => (
          <motion.li
            key={edit.request}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex flex-col gap-2"
          >
            <p className="me-auto max-w-[88%] rounded-[12px] bg-surface px-4 py-2 text-[12px] leading-[1.9] shadow-[0_6px_18px_-16px_rgb(22_5_72/0.4)]">
              {edit.request}
            </p>
            <p className="ms-auto flex max-w-[92%] items-start gap-2 rounded-[12px] bg-composer px-4 py-2 text-[12px] leading-[1.9]">
              <Check className="mt-1 size-3.5 shrink-0 text-emerald-600" />
              {edit.result}
            </p>
          </motion.li>
        ))}
      </ul>
      <div className="mt-auto flex items-center gap-2 rounded-[14px] border border-composer-border bg-composer px-4 py-2.5 text-[12px] text-muted">
        <Sparkles className="size-3.5 shrink-0 text-accent-2" />
        تغییری بخواهید؛ نسخه تازه ساخته می‌شود…
      </div>
    </div>
  )
}
