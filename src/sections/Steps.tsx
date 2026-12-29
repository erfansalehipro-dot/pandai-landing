import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../lib/content'
import { faNumber } from '../lib/fa'

export function Steps() {
  const { steps, display } = useContent()
  return (
    <section id="how" className="scroll-mt-24 border-t border-line py-16 sm:py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow={steps.eyebrow} title={steps.title} style={display.sections.steps} />
        <ol className="relative mt-8 grid gap-5 md:mt-14 md:gap-6 md:grid-cols-3">
          <div aria-hidden className="absolute inset-x-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent md:block" />
          {steps.items.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <li className="relative flex flex-col items-start gap-5 md:items-center md:text-center">
                <span className="depth relative grid size-12 place-items-center rounded-[16px] bg-accent text-[17px] font-bold text-white">
                  {faNumber(i + 1, { useGrouping: false })}
                </span>
                <div>
                  <h3 className="text-[17px] font-bold">{step.title}</h3>
                  <p
                    className="mx-auto mt-2 max-w-xs leading-[1.95] text-muted"
                    style={{ fontSize: `clamp(13.5px, 2.4vw, ${display.sections.steps.bodySize}px)` }}
                  >
                    {step.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
