import type { ElementType } from 'react'

import type { SectionStyle } from '../content'
import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  style,
  align = 'center',
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  style?: SectionStyle
  align?: 'center' | 'left'
  className?: string
}) {
  const level = style?.headingLevel ?? 'h2'
  const size = style?.headingSize
  const bodySize = style?.bodySize
  const Tag = level as ElementType
  return (
    <Reveal className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className="mb-3 text-[13px] font-medium text-accent-2">{eyebrow}</p>}
      <Tag
        className="text-balance font-bold leading-[1.45] sm:leading-[1.4]"
        style={size ? { fontSize: `clamp(${Math.round(size * 0.55)}px, 5.2vw, ${size}px)` } : undefined}
      >
        {title}
      </Tag>
      {description && (
        <p
          className="mt-4 text-pretty leading-[1.9] text-muted"
          style={bodySize ? { fontSize: `clamp(14px, 2.6vw, ${bodySize}px)` } : { fontSize: 16 }}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
