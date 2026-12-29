import { ArrowLeft } from 'lucide-react'
import type { ElementType } from 'react'

import { Aurora } from '../components/Aurora'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { useContent } from '../lib/content'

export function Cta() {
  const { cta, display } = useContent()
  const style = display.sections.cta
  const Heading = style.headingLevel as ElementType
  return (
    <section id="cta" className="scroll-mt-24 py-8 sm:py-12">
      <Container>
        <Reveal>
          <div className="depth relative overflow-hidden rounded-[24px] bg-accent px-5 py-12 text-center shadow-glow sm:rounded-[32px] sm:px-12 sm:py-20 md:py-28 [--depth-edge:rgb(255_255_255/0.12)]">
            <Aurora intensity={1.2} />
            <div aria-hidden className="noise pointer-events-none absolute inset-0" />
            <div className="relative mx-auto max-w-xl">
              <Heading
                className="text-balance font-extrabold leading-[1.45] text-white"
                style={{ fontSize: `clamp(${Math.round(style.headingSize * 0.55)}px, 5.4vw, ${style.headingSize}px)` }}
              >
                {cta.title}
              </Heading>
              <p
                className="mt-4 leading-[2] text-white/75"
                style={{ fontSize: `clamp(14px, 2.4vw, ${style.bodySize}px)` }}
              >
                {cta.description}
              </p>
              <div className="mt-8 flex justify-center">
                <a
                  href={cta.href}
                  className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-control-lg bg-white px-5 text-[14px] font-medium text-accent transition-[background-color,color,transform,box-shadow] duration-200 hover:bg-surface-2 active:scale-[0.985] sm:h-13 sm:px-6 sm:text-[15px]"
                >
                  {cta.button}
                  <ArrowLeft className="size-4 shrink-0" />
                </a>
              </div>
              <p className="mt-5 text-[12.5px] text-white/60">{cta.note}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
