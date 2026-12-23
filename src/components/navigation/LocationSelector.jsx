import { MapPin, Check, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { neighbourhoods } from '../../mock/data'
import { cn } from '../../lib/cn'

export default function LocationSelector({ compact, hero, full }) {
  const { neighbourhood, setNeighbourhood } = useApp()
  const [open, setOpen] = useState(false)
  return (
    <div className={cn('relative', (compact || hero) && 'min-w-0 max-w-full', full && 'w-full')}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex items-center gap-2 rounded-xl text-left transition',
          full && 'w-full justify-between',
          hero
            ? 'h-10 max-w-full border border-white/20 bg-dark/35 px-2.5 text-white backdrop-blur-md hover:bg-dark/55'
            : compact
              ? 'h-9 max-w-full border border-line bg-canvas/70 px-2.5 hover:border-primary/40 hover:bg-surface'
              : 'h-10 border border-line bg-canvas/80 px-3 hover:border-primary/40 hover:bg-surface',
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className={cn('flex shrink-0 items-center justify-center rounded-lg', hero ? 'h-7 w-7 bg-secondary text-white' : 'h-7 w-7 bg-primary/10 text-primary')}>
            <MapPin className={cn('h-4 w-4 shrink-0', hero ? 'text-white' : 'text-primary')} />
          </span>
          <span className="min-w-0">
            <span className={cn('flex items-center gap-1 truncate text-xs font-bold leading-tight sm:text-sm', hero ? 'text-white' : 'text-ink')}>
              <span className="truncate">{neighbourhood.name}</span>
              {hero && <ChevronDown className="h-3.5 w-3.5 shrink-0 text-white/80" />}
            </span>
            {(!compact || hero) && (
              <span className={cn('block truncate text-[11px] leading-tight', hero ? 'text-white/75' : 'text-ink-soft')}>
                {neighbourhood.city} • {neighbourhood.pin}
              </span>
            )}
          </span>
        </span>
        {!hero && <ChevronDown className="h-3.5 w-3.5 shrink-0 text-ink-soft" />}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div
            className={cn(
              'absolute left-0 top-full z-40 mt-2 rounded-2xl border border-line bg-surface p-2 text-ink shadow-pop animate-scale-in',
              full ? 'w-full' : 'w-[min(18rem,calc(100vw-1.5rem))]',
            )}
          >
            <p className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
              Switch neighbourhood
            </p>
            {neighbourhoods.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => { setNeighbourhood(n); setOpen(false) }}
                className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover:bg-canvas"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{n.name}</p>
                  <p className="truncate text-xs text-ink-soft">{n.city} • {n.members.toLocaleString('en-IN')} neighbours</p>
                </div>
                {n.id === neighbourhood.id && <Check className="h-4 w-4 shrink-0 text-primary" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
