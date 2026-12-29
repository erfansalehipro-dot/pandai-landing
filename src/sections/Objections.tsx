import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../lib/content'

export function Objections() {
  const { objections, display } = useContent()
  return (
    <section id="why" className="scroll-mt-24 border-t border-line py-16 sm:py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow={objections.eyebrow} title={objections.title} style={display.sections.objections} />
        <div className="mt-8 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {objections.items.map((item, i) => (
            <Reveal key={item.q} delay={(i % 3) * 0.08} className="h-full">
              <article className="depth relative flex h-full flex-col rounded-card bg-surface p-5 shadow-glow sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-surface-2 text-[14px] font-bold text-accent">؟</span>
                  <h3 className="text-pretty text-[15px] font-bold leading-[1.8]">{item.q}</h3>
                </div>
                <p
                  className="mt-4 text-pretty leading-[2] text-muted"
                  style={{ fontSize: `clamp(13.5px, 2.4vw, ${display.sections.objections.bodySize}px)` }}
                >
                  {item.a}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
