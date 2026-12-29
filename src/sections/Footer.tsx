import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { useContent } from '../lib/content'

export function Footer() {
  const { footer } = useContent()
  return (
    <footer className="border-t border-line pt-12 pb-8 sm:pt-16 sm:pb-10">
      <Container>
        <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-[1.4fr_repeat(4,1fr)] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted sm:text-[14px]">{footer.blurb}</p>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title} className="min-w-0">
              <p className="text-[12.5px] font-semibold text-fg sm:text-[13px]">{col.title}</p>
              <ul className="mt-3 flex flex-col gap-1.5 sm:mt-4 sm:gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="block text-[13px] text-muted transition-colors hover:text-accent sm:text-[14px]">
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
