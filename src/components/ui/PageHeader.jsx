import { cn } from '../../lib/cn'

const tones = {
  primary: { chip: 'from-primary to-primary-700', tint: 'from-primary/[0.09]', glow: 'bg-primary/15' },
  secondary: { chip: 'from-secondary to-secondary-600', tint: 'from-secondary/[0.10]', glow: 'bg-secondary/15' },
  danger: { chip: 'from-danger to-[#c43439]', tint: 'from-danger/[0.09]', glow: 'bg-danger/15' },
  success: { chip: 'from-success to-[#108253]', tint: 'from-success/[0.09]', glow: 'bg-success/15' },
}

export default function PageHeader({ title, subtitle, actions, icon: Icon, className, tone = 'primary', gif }) {
  const t = tones[tone] || tones.primary
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-line bg-surface shadow-card',
        className,
      )}
    >
      <div className={cn('pointer-events-none absolute inset-0 bg-gradient-to-r to-transparent', t.tint)} />
      <div className={cn('pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full blur-3xl', t.glow)} />
      <div className="relative flex flex-col gap-3.5 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-3.5">
          {gif ? (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface p-1 shadow-sm">
              <img src={gif} alt="" className="h-full w-full object-contain" />
            </div>
          ) : Icon ? (
            <div
              className={cn(
                'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-sm',
                t.chip,
              )}
            >
              <Icon className="h-6 w-6" />
            </div>
          ) : null}
          <div className="min-w-0">
            <h1 className="truncate text-xl font-extrabold tracking-tight text-ink sm:text-2xl sm:leading-tight">
              {title}
            </h1>
            {subtitle && <p className="mt-0.5 text-sm text-ink-soft">{subtitle}</p>}
          </div>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  )
}
