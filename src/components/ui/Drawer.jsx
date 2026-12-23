import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function Drawer({ open, onClose, title, children, side = 'right', footer, width = 'max-w-sm' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-[95]">
      <div className="absolute inset-0 bg-dark/40 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div
        className={cn(
          'absolute top-0 bottom-0 flex w-full flex-col bg-surface shadow-pop',
          width,
          side === 'right'
            ? 'right-0 animate-[slide-up_0.2s_ease-out]'
            : 'left-0 animate-[slide-up_0.2s_ease-out]',
        )}
        style={{
          animation:
            side === 'right'
              ? 'slideInRight .25s ease-out'
              : 'slideInLeft .25s ease-out',
        }}
      >
        <div className="flex items-center justify-between border-b border-line p-4">
          <h3 className="text-base font-bold text-ink">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-soft hover:bg-canvas hover:text-ink"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin p-4">{children}</div>
        {footer && <div className="border-t border-line p-4">{footer}</div>}
      </div>
      <style>{`
        @keyframes slideInRight { from { transform: translateX(100%);} to { transform: translateX(0);} }
        @keyframes slideInLeft { from { transform: translateX(-100%);} to { transform: translateX(0);} }
      `}</style>
    </div>,
    document.body,
  )
}
