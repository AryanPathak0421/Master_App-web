import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react'
import { cn } from '../../lib/cn'

const ToastCtx = createContext(null)
export const useToast = () => useContext(ToastCtx)

const icons = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
}
const accent = {
  success: 'text-success',
  error: 'text-danger',
  warning: 'text-warning',
  info: 'text-primary',
}

const MAX_TOASTS = 2

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef(new Map())

  const clearTimer = (id) => {
    const t = timers.current.get(id)
    if (t) {
      clearTimeout(t)
      timers.current.delete(id)
    }
  }

  const dismiss = useCallback((id) => {
    clearTimer(id)
    setToasts((list) => list.filter((x) => x.id !== id))
  }, [])

  const toast = useCallback(
    (message, opts = {}) => {
      const type = opts.type || 'success'
      const duration = opts.duration || 2600

      setToasts((prev) => {
        const existing = prev.find((x) => x.message === message && x.type === type)
        if (existing) {
          clearTimer(existing.id)
          timers.current.set(existing.id, setTimeout(() => dismiss(existing.id), duration))
          return prev.map((x) => (x.id === existing.id ? { ...x, count: (x.count || 1) + 1 } : x))
        }

        const id = Math.random().toString(36).slice(2)
        const item = { id, message, type, title: opts.title, count: 1 }
        timers.current.set(id, setTimeout(() => dismiss(id), duration))

        const next = [...prev, item]
        if (next.length > MAX_TOASTS) {
          const evicted = next.slice(0, next.length - MAX_TOASTS)
          evicted.forEach((e) => clearTimer(e.id))
          return next.slice(-MAX_TOASTS)
        }
        return next
      })
    },
    [dismiss],
  )

  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed bottom-20 left-3 right-3 z-[100] mx-auto flex max-w-sm flex-col gap-2 sm:left-auto sm:right-6 sm:w-full lg:bottom-6">
        {toasts.map((t) => {
          const Icon = icons[t.type]
          return (
            <div
              key={t.id}
              role="status"
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-line bg-surface p-3.5 shadow-pop animate-slide-up"
            >
              <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', accent[t.type])} />
              <div className="min-w-0 flex-1">
                {t.title && <p className="text-sm font-semibold text-ink">{t.title}</p>}
                <p className="text-sm text-ink-soft">
                  {t.message}
                  {t.count > 1 && (
                    <span className="ml-2 inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                      x{t.count}
                    </span>
                  )}
                </p>
              </div>
              <button
                onClick={() => dismiss(t.id)}
                className="text-ink-soft/60 transition hover:text-ink"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastCtx.Provider>
  )
}
