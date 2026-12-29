import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { useContent } from '../lib/content'
import { faNumber } from '../lib/fa'

function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [inView, value])
  return (
    <span ref={ref} className="tabular-nums">
      {faNumber(display, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}

export function Metrics() {
  const { metrics } = useContent()
  return (
    <section aria-label="آمار پندای" className="border-t border-line py-12 sm:py-20">
      <Container>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-8 rounded-card bg-surface p-5 shadow-glow sm:gap-x-6 sm:gap-y-12 sm:p-8 md:grid-cols-4 sm:p-10">
          {metrics.map((m, i) => (
            <Reveal key={`${m.label}-${i}`} delay={i * 0.08}>
              <div className="flex flex-col gap-3 md:items-center md:text-center">
                <dd className="order-1 text-[30px] font-extrabold leading-none text-accent sm:text-[36px] md:text-[46px]">
                  <CountUp value={m.value} decimals={m.decimals} suffix={m.suffix} />
                </dd>
                <dt className="order-2 text-[14px] leading-[1.8] text-muted">{m.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}
