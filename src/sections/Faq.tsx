import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../lib/content'
import { cx } from '../lib/cx'

export function Faq() {
  const { faq, display } = useContent()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="scroll-mt-24 border-t border-line py-16 sm:py-24 md:py-32">
      <Container className="max-w-[760px]">
        <SectionHeading title={faq.title} style={display.sections.faq} />
        <Reveal className="mt-12">
          <ul className="depth relative divide-y divide-line rounded-card bg-surface shadow-glow">
            {faq.items.map((item, i) => {
              const isOpen = open === i
              return (
                <li key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-start sm:gap-6 sm:px-6 sm:py-5"
                  >
                    <span className="text-[15.5px] font-medium leading-[1.8]">{item.q}</span>
                    <span
                      className={cx(
                        'grid size-7 shrink-0 place-items-center rounded-[9px] bg-surface-2 text-accent transition-transform duration-300',
                        isOpen && 'rotate-45',
                      )}
                    >
                      <Plus className="size-3.5" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className="px-4 pb-5 leading-[2] text-muted sm:px-6 sm:pb-6"
                          style={{ fontSize: `clamp(13.5px, 2.4vw, ${display.sections.faq.bodySize}px)` }}
                        >
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
