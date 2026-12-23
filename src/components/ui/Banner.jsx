import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { cn } from '../../lib/cn'

/**
 * Full-bleed editorial visual banner with photo background, refined dark gradient scrim,
 * optional animated GIF accent, badge, CTA, and responsive typography.
 */
export function VisualBanner({
  image,
  gif,
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaTo,
  onCtaClick,
  tone = 'primary',
  rightSlot,
  className,
  compact = false,
}) {
  const toneGradients = {
    primary: 'from-dark/90 via-dark/70 to-primary-900/45',
    secondary: 'from-dark/90 via-dark/68 to-secondary-600/40',
    success: 'from-dark/90 via-dark/68 to-success/45',
    danger: 'from-dark/92 via-dark/75 to-danger/55',
  }

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-line/80 bg-dark text-white shadow-card',
        compact ? 'min-h-[156px]' : 'min-h-[196px] sm:min-h-[224px]',
        className,
      )}
    >
      {image && (
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          loading="lazy"
        />
      )}
      <div className={cn('absolute inset-0 bg-gradient-to-r', toneGradients[tone] || toneGradients.primary)} />

      <div className={cn('relative z-10 flex h-full min-w-0 flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-7', compact && 'p-4 sm:p-5')}>
        <div className="min-w-0 max-w-xl">
          {eyebrow && (
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white/95 backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-secondary-300" /> {eyebrow}
            </span>
          )}
          <h2 className={cn('font-extrabold tracking-tight text-white', compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl')}>
            {title}
          </h2>
          {description && (
            <p className="mt-1.5 text-sm leading-relaxed text-white/80 line-clamp-2">
              {description}
            </p>
          )}
          {ctaLabel && (
            <div className="mt-4">
              {ctaTo ? (
                <Link
                  to={ctaTo}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-dark shadow-sm transition hover:bg-canvas sm:text-sm"
                >
                  {ctaLabel} <ArrowRight className="h-4 w-4 text-primary" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={onCtaClick}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-dark shadow-sm transition hover:bg-canvas sm:text-sm"
                >
                  {ctaLabel} <ArrowRight className="h-4 w-4 text-primary" />
                </button>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
          {rightSlot}
          {gif && (
            <div className="hidden h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-2 backdrop-blur-md sm:flex">
              <img src={gif} alt="" className="h-full w-full object-contain" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Interactive rotating spotlight banner carousel for the Home feed & discovery views.
 */
export function BannerCarousel({ slides = [], autoPlayMs = 6000, className }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), autoPlayMs)
    return () => clearInterval(id)
  }, [slides.length, autoPlayMs])

  if (!slides.length) return null
  const current = slides[index]

  return (
    <div className={cn('relative', className)}>
      <VisualBanner {...current} />

      {slides.length > 1 && (
        <div className="mt-2.5 flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.title || i}
                type="button"
                aria-label={`Show banner ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  i === index ? 'w-6 bg-primary' : 'w-1.5 bg-line hover:bg-ink-soft/40',
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous banner"
              onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft transition hover:border-primary/40 hover:text-ink"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next banner"
              onClick={() => setIndex((i) => (i + 1) % slides.length)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft transition hover:border-primary/40 hover:text-ink"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
