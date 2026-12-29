import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { useContent } from '../lib/content'

export function Footer() {
  const { footer } = useContent()
  return (
    <footer className="border-t border-line pt-12 pb-8 sm:pt-16 sm:pb-10">
      <Container>
        <div className="grid gap-8 sm:gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">{footer.blurb}</p>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <p className="text-[13px] font-semibold text-fg">{col.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-[14px] text-muted transition-colors hover:text-accent">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-line pt-6">
          <p className="text-[13px] text-faint">{footer.legal}</p>
        </div>
      </Container>
    </footer>
  )
}
