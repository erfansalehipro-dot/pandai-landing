import { Check } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../lib/content'
import { cx } from '../lib/cx'
import { faNumber } from '../lib/fa'

export function Pricing() {
  const content = useContent()
  const { pricing, display, appUrl } = content
  const scrollRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  useEffect(() => {
    const idx = pricing.tiers.findIndex((t) => t.popular)
    if (idx < 0) return
    const container = scrollRef.current
    const card = cardRefs.current[idx]
    if (!container || !card) return
    if (container.scrollWidth <= container.clientWidth) return
    requestAnimationFrame(() => {
      const left = card.getBoundingClientRect().left - container.getBoundingClientRect().left + container.scrollLeft
      container.scrollTo({ left, behavior: 'auto' })
    })
  }, [pricing.tiers])
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-line py-16 sm:py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          description={pricing.description}
          style={display.sections.pricing}
        />

        <div ref={scrollRef} className="mt-6 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:overflow-visible sm:snap-none sm:px-0 lg:grid-cols-4">
          {pricing.tiers.map((tier, i) => {
            const isFree = (tier.monthly ?? 0) === 0
            const months = tier.months ?? 0
            const monthlyEq = months > 0 ? Math.ceil((tier.monthly ?? 0) / months) : 0
            return (
              <Reveal key={`${tier.name}-${i}`} delay={i * 0.08} className="h-full w-[78vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink">
                <div ref={(el) => { cardRefs.current[i] = el }} className={cx('relative h-full', tier.popular && 'pricing-featured animate-float')}>
                  {tier.popular && (
                    <div aria-hidden className="pointer-events-none absolute -inset-[3px] rounded-[25px] bg-[conic-gradient(from_0deg,#160548,#6b4bd6,#b49bea,#7c5cd6,#160548)] animate-[spin_7s_linear_infinite]" />
                  )}
                  <article
                    className={cx(
                      'depth relative flex h-full flex-col rounded-card bg-surface p-4 sm:p-7',
                      tier.popular
                        ? 'shadow-[0_34px_70px_-38px_rgb(107_75_214/0.55)] [--depth-edge:#b49bea]'
                        : 'shadow-glow',
                    )}
                  >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[16px] font-bold sm:text-[17px]">{tier.name}</h3>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {tier.popular && (
                        <span className="rounded-[8px] bg-surface-2 px-2 py-1 text-[11px] font-medium text-accent">
                          {pricing.popularLabel}
                        </span>
                      )}
                      {(tier.badge ?? '') && !tier.popular && (
                        <span className="rounded-[8px] bg-surface-2 px-2 py-1 text-[11px] font-medium text-accent">
                          {tier.badge}
                        </span>
                      )}
                      {(tier.discount ?? 0) > 0 && (
                        <span className="rounded-[8px] bg-accent px-2 py-1 text-[10px] font-medium text-white sm:text-[11px]">
                          {faNumber(tier.discount ?? 0)}٪ تخفیف
                        </span>
                      )}
                    </div>
                  </div>
                  {months > 0 && (
                    <p className="mt-1 text-[11.5px] text-muted sm:text-[12.5px]">{faNumber(months)} ماه · {faNumber(tier.credits ?? 0)} اعتبار</p>
                  )}
                  {months === 0 && (
                    <p className="mt-1 text-[11.5px] text-muted sm:text-[12.5px]">{pricing.freeNote}</p>
                  )}
                  <p className="mt-1 min-h-0 text-[13px] leading-[1.8] text-muted sm:min-h-[46px] sm:text-[14px]">{tier.description}</p>
                  <div className="mt-4 flex min-h-[44px] flex-wrap items-baseline gap-x-1.5 gap-y-1 sm:mt-6 sm:min-h-[52px]">
                    {isFree ? (
                      <span className="text-[28px] font-extrabold leading-none sm:text-[32px] md:text-[38px]">{pricing.freeLabel}</span>
                    ) : (
                      <>
                        <span className="text-[28px] font-extrabold leading-none tabular-nums sm:text-[32px] md:text-[38px]">{faNumber(tier.monthly ?? 0)}</span>
                        <span className="text-[12px] text-muted sm:text-[13px]">{pricing.currency}</span>
                      </>
                    )}
                  </div>
                  {!isFree && months > 0 && (
                    <p className="mt-1.5 text-[11px] leading-[1.8] text-faint sm:mt-2 sm:text-[12.5px]">
                      برای {faNumber(months)} ماه · ماهانه {faNumber(monthlyEq)} {pricing.currency}
                    </p>
                  )}
                  <Button variant={tier.popular ? 'primary' : 'secondary'} href={appUrl} className="mt-3 w-full sm:mt-4">
                    {tier.cta}
                  </Button>
                  <ul className="mt-4 flex flex-col gap-2 border-t border-line pt-4 sm:mt-7 sm:gap-3 sm:pt-7">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[12.5px] leading-[1.7] text-fg/90 sm:gap-3 sm:text-[14px] sm:leading-[1.8]">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-[5px] bg-surface-2 text-accent sm:size-4.5 sm:rounded-[6px]">
                          <Check className="size-2.5 sm:size-3" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </article>
                </div>
              </Reveal>
            )
          })}
        </div>
        <p className="mt-3 text-center text-[11px] text-faint sm:hidden">برای دیدن بقیهٔ بسته‌ها، به چپ بکشید.</p>
        <Reveal className="mt-6 sm:mt-8">
          <p className="text-center text-[12.5px] leading-[1.9] text-faint">{pricing.creditNote}</p>
        </Reveal>
      </Container>
    </section>
  )
}