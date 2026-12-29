import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { useContent } from '../lib/content'

export function LogoCloud() {
  const content = useContent()
  const items = content.logos.filter((item) => item.label)
  const style = content.display.sections.logos
  const doubled = [...items, ...items]
  return (
    <section aria-label="ابزارها و پایه‌های پندای" className="py-8 sm:py-12">
      <Container>
        <Reveal>
          <p className="text-center text-faint" style={{ fontSize: `clamp(12px, 2vw, ${style.headingSize}px)` }}>
            {content.logosTitle}
          </p>
        </Reveal>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-6 pe-6 hover:[animation-play-state:paused] sm:gap-10 sm:pe-10">
            {doubled.map((item, i) => (
              <li
                key={`${item.label}-${i}`}
                className="flex items-center gap-2 text-[15px] font-medium text-fg/55"
                style={{ fontSize: `clamp(13px, 2vw, ${style.bodySize}px)` }}
              >
                {item.icon ? (
                  <img src={item.icon} alt="" aria-hidden className="size-5 shrink-0 opacity-70" />
                ) : (
                  <span aria-hidden className="size-1.5 rounded-full bg-accent-3" />
                )}
                <span className="whitespace-nowrap">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
