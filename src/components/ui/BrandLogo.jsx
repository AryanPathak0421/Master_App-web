import { cn } from '../../lib/cn'

export default function BrandLogo({ size = 'md', showText = true, subtitle, className, textClass = '' }) {
  const sizes = {
    sm: 'h-7 w-7 rounded-lg',
    md: 'h-9 w-9 rounded-xl',
    lg: 'h-10 w-10 rounded-xl',
  }
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-2.5', className)}>
      <span className={cn('overflow-hidden border border-line bg-white p-0.5 shadow-sm', sizes[size])}>
        <img src="/images/logo.jpg" alt="Appzeto logo" className="h-full w-full object-contain" />
      </span>
      {showText && (
        <span className="min-w-0 leading-tight">
          <span className={cn('block text-lg font-extrabold tracking-tight text-ink', subtitle && 'text-sm', textClass)}>
            Appzeto
          </span>
          {subtitle && (
            <span className="block text-[11px] font-semibold text-primary">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  )
}
