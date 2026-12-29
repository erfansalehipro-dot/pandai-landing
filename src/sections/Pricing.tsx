import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { useState } from 'react'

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
  const [yearly, setYearly] = useState(true)
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          description={pricing.description}
          style={display.sections.pricing}
        />

        <Reveal className="mt-10 flex justify-center">
          <div role="radiogroup" aria-label="دوره صورت‌حساب" className="depth relative grid h-11 grid-cols-2 rounded-control bg-surface p-1 text-[14px]">
            {(['monthly', 'yearly'] as const).map((period) => {
              const selected = (period === 'yearly') === yearly
              return (
                <button
                  key={period}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setYearly(period === 'yearly')}
                  className={cx('relative z-10 flex items-center justify-center gap-2 rounded-[10px] px-5 transition-colors', selected ? 'text-accent' : 'text-muted hover:text-fg')}
                >
                  {selected && (
                    <motion.span
                      layoutId="billing-pill"
                      className="absolute inset-0 -z-10 rounded-[10px] bg-surface-2"
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                    />
                  )}
                  {period === 'monthly' ? pricing.monthlyLabel : pricing.yearlyLabel}
                  {period === 'yearly' && (
                    <span className="rounded-[6px] bg-accent px-1.5 py-0.5 text-[10.5px] font-medium text-white">{pricing.yearlyBadge}</span>
                  )}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {pricing.tiers.map((tier, i) => {
            const price = yearly ? tier.yearly : tier.monthly
            return (
              <Reveal key={`${tier.name}-${i}`} delay={i * 0.08} className="h-full">
                <article
                  className={cx(
                    'depth relative flex h-full flex-col rounded-card bg-surface p-7',
                    tier.popular
                      ? 'shadow-[0_34px_70px_-38px_rgb(22_5_72/0.55)] [--depth-edge:#cbbfee]'
                      : 'shadow-glow',
                  )}
                >
                  {tier.popular && (
                    <span className="absolute end-6 top-6 rounded-[8px] bg-surface-2 px-2 py-1 text-[12px] font-medium text-accent">
                      {pricing.popularLabel}
                    </span>
                  )}
                  <h3 className="text-[17px] font-bold">{tier.name}</h3>
                  <p className="mt-1 min-h-[46px] text-[14px] leading-[1.85] text-muted">{tier.description}</p>
                  <div className="mt-6 flex min-h-[52px] flex-wrap items-baseline gap-x-1.5 gap-y-1">
                    {price === 0 ? (
                      <>
                        <span className="text-[38px] font-extrabold leading-none">{pricing.freeLabel}</span>
                        <span className="text-[14px] text-muted">{pricing.freeNote}</span>
                      </>
                    ) : (
                      <>
                        <span className="text-[38px] font-extrabold leading-none tabular-nums">{faNumber(price)}</span>
                        <span className="text-[13px] text-muted">{pricing.currency}</span>
                        <span className="text-[13px] text-muted">{yearly ? 'در سال' : 'در ماه'}</span>
                      </>
                    )}
                  </div>
                  <p className="mt-2 min-h-[42px] text-[12.5px] leading-[1.85] text-faint">
                    {price === 0 ? '' : yearly ? pricing.yearlyNote : pricing.monthlyNote}
                  </p>
                  <Button variant={tier.popular ? 'primary' : 'secondary'} href={appUrl} className="mt-4 w-full">
                    {tier.cta}
                  </Button>
                  <ul className="mt-7 flex flex-col gap-3 border-t border-line pt-7">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[14px] leading-[1.8] text-fg/90">
                        <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-[6px] bg-surface-2 text-accent">
                          <Check className="size-3" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
        <Reveal className="mt-8">
          <p className="text-center text-[12.5px] leading-[1.9] text-faint">{pricing.creditNote}</p>
        </Reveal>
      </Container>
    </section>
  )
}
