import { cn } from '../../lib/cn'

export function Tabs({ tabs, value, onChange, className, size = 'md' }) {
  return (
    <div
      className={cn(
        'flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-line',
        className,
      )}
      role="tablist"
    >
      {tabs.map((t) => {
        const key = typeof t === 'string' ? t : t.value
        const label = typeof t === 'string' ? t : t.label
        const count = typeof t === 'object' ? t.count : undefined
        const active = value === key
        return (
          <button
            key={key}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(key)}
            className={cn(
              'relative shrink-0 whitespace-nowrap font-semibold transition-colors',
              size === 'sm' ? 'px-3 py-2 text-sm' : 'px-4 py-2.5 text-sm',
              active ? 'text-primary' : 'text-ink-soft hover:text-ink',
            )}
          >
            {label}
            {count != null && (
              <span
                className={cn(
                  'ml-1.5 rounded-full px-2 py-0.5 text-[11px] font-bold',
                  active ? 'bg-primary/10 text-primary' : 'bg-canvas text-ink-soft',
                )}
              >
                {count}
              </span>
            )}
            {active && (
              <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />
            )}
          </button>
        )
      })}
    </div>
  )
}

export function Segmented({ options, value, onChange, className }) {
  return (
    <div className={cn('inline-flex rounded-xl border border-line bg-canvas p-1', className)}>
      {options.map((opt) => {
        const key = typeof opt === 'string' ? opt : opt.value
        const label = typeof opt === 'string' ? opt : opt.label
        const active = value === key
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all sm:text-sm',
              active ? 'bg-surface text-primary shadow-sm' : 'text-ink-soft hover:text-ink',
            )}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
