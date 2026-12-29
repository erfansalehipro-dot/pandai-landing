import { cx } from '../lib/cx'
import { defaultContent } from '../content'

// لوگوی رسمی پندای از همان فایل محصول (public/logo.svg).
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/icons/pandai-bulb.svg"
      alt=""
      aria-hidden
      className={cx('size-8 shrink-0 rounded-[10px] object-contain', className)}
    />
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#" aria-label={defaultContent.brand.name} className={cx('inline-flex items-center', className)}>
      <img src="/logo.svg" alt={defaultContent.brand.name} height={40} className="h-9 w-auto sm:h-10" />
    </a>
  )
}
