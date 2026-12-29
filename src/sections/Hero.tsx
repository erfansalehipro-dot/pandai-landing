import { motion } from 'motion/react'
import { ArrowLeft, Sparkles } from 'lucide-react'
import type { ElementType } from 'react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { DashboardMock } from '../components/DashboardMock'
import { useContent } from '../lib/content'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const content = useContent()
  const { hero, display } = content
  const style = display.sections.hero
  const [line1, line2] = hero.title
  const Heading = style.headingLevel as ElementType
  const prefix = line2.split(hero.highlight)[0]
  const prefixParts = prefix.trimEnd().split(' ')
  const lastWord = prefixParts.pop() ?? ''
  const prefixRest = prefixParts.join(' ')
  return (
    <section className="relative overflow-visible pt-14 pb-4 sm:pt-20 sm:pb-6 md:pt-28">
      <Aurora />
      <div aria-hidden className="grid-lines absolute inset-x-0 top-0 h-[720px]" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-4 md:gap-8 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0, y: [0, -18, 0] }}
            transition={{ duration: 0.8, delay: 0.1, ease, y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
            className="flex justify-center md:col-span-1"
          >
            <img
              src="/pandai-logo-big.webp"
              alt="پندای"
              width={567}
              height={567}
              decoding="async"
              className="h-auto w-[260px] max-w-none drop-shadow-[0_30px_60px_rgb(22_5_72/0.3)] sm:w-[380px] md:w-[567px] md:translate-x-[17px]"
              loading="lazy"
            />
          </motion.div>

          <div className="md:col-span-2 text-right">
            <motion.a
              href="#pricing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="depth relative inline-flex h-8 items-center gap-2 rounded-full bg-surface ps-2 pe-3 text-[13px] text-muted shadow-[0_8px_20px_-16px_rgb(22_5_72/0.5)] transition-colors hover:text-accent"
            >
              <Sparkles className="size-3.5 text-accent-2" />
              {hero.badge}
              <ArrowLeft className="size-3.5" />
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="mt-6"
            >
              <Heading
                className="text-balance font-extrabold leading-[1.35] sm:leading-[1.35]"
                style={{ fontSize: `clamp(${Math.round(style.headingSize * 0.5)}px, 6.2vw, ${style.headingSize}px)` }}
              >
                {line1}{' '}
                {prefixRest}{' '}
                <span className="inline-flex items-center align-middle whitespace-nowrap">
                  {lastWord}{'\u00A0'}
                  <img
                    src="/pandai-logo-bold.svg"
                    alt={hero.highlight}
                    className="inline-block h-[1.2em] w-auto"
                  />
                  <span className="sr-only">{hero.highlight}</span>
                </span>
                {line2.split(hero.highlight)[1]}
              </Heading>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mt-6 max-w-2xl text-pretty leading-[2] text-muted ms-auto"
              style={{ fontSize: `clamp(14px, 2.6vw, ${style.bodySize}px)` }}
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
              className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:justify-center"
            >
              <Button size="lg" href={hero.primary.href} className="w-full sm:w-auto">
                {hero.primary.label}
                <ArrowLeft />
              </Button>
              <Button size="lg" variant="secondary" href={hero.secondary.href} className="w-full sm:w-auto">
                {hero.secondary.label}
              </Button>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-4 text-[13px] text-faint"
            >
              {hero.footnote}
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease }}
          style={{ transformPerspective: 1400 }}
          className="relative mx-auto mt-6 max-w-[1040px] sm:mt-8 md:mt-10"
        >
          <div
            aria-hidden
            className="absolute -inset-x-4 -top-10 bottom-0 -z-10 rounded-[40px] bg-[radial-gradient(60%_50%_at_50%_0%,rgb(124_92_214/0.22),transparent)] blur-2xl sm:-inset-x-10"
          />
          {hero.media.src ? (
            <img
              src={hero.media.src}
              alt={hero.media.alt}
              className="w-full rounded-window shadow-glow"
              loading="lazy"
              width={1600}
              height={1000}
            />
          ) : (
            <DashboardMock />
          )}
        </motion.div>
      </Container>
    </section>
  )
}