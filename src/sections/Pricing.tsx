import { Check } from 'lucide-react'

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
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-line py-16 sm:py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          description={pricing.description}
          style={display.sections.pricing}
        />

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.tiers.map((tier, i) => {
            const isFree = (tier.monthly ?? 0) === 0
            const months = tier.months ?? 0
            const monthlyEq = months > 0 ? Math.ceil((tier.monthly ?? 0) / months) : 0
            return (
              <Reveal key={`${tier.name}-${i}`} delay={i * 0.08} className="h-full">
                <article
                  className={cx(
                    'depth relative flex h-full flex-col rounded-card bg-surface p-5 sm:p-7',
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
                  {(tier.badge ?? '') && !tier.popular && (
                    <span className="absolute end-6 top-6 rounded-[8px] bg-surface-2 px-2 py-1 text-[12px] font-medium text-accent">
                      {tier.badge}
                    </span>
                  )}
                  {(tier.discount ?? 0) > 0 && (
                    <span className="absolute start-6 top-6 rounded-[8px] bg-accent px-2 py-1 text-[11px] font-medium text-white">
                      {faNumber(tier.discount ?? 0)}٪ تخفیف
                    </span>
                  )}
                  <h3 className="text-[17px] font-bold">{tier.name}</h3>
                  {months > 0 && (
                    <p className="mt-1 text-[12.5px] text-muted">{faNumber(months)} ماه · {faNumber(tier.credits ?? 0)} اعتبار</p>
                  )}
                  {months === 0 && (
                    <p className="mt-1 text-[12.5px] text-muted">{pricing.freeNote}</p>
                  )}
                  <p className="mt-1 min-h-[46px] text-[14px] leading-[1.85] text-muted">{tier.description}</p>
                  <div className="mt-6 flex min-h-[52px] flex-wrap items-baseline gap-x-1.5 gap-y-1">
                    {isFree ? (
                      <span className="text-[32px] font-extrabold leading-none sm:text-[38px]">{pricing.freeLabel}</span>
                    ) : (
                      <>
                        <span className="text-[32px] font-extrabold leading-none tabular-nums sm:text-[38px]">{faNumber(tier.monthly ?? 0)}</span>
                        <span className="text-[13px] text-muted">{pricing.currency}</span>
                      </>
                    )}
                  </div>
                  {!isFree && months > 0 && (
                    <p className="mt-2 text-[12.5px] leading-[1.85] text-faint">
                      برای {faNumber(months)} ماه · ماهانه {faNumber(monthlyEq)} {pricing.currency}
                    </p>
                  )}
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