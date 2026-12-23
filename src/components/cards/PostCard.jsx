import { useState } from 'react'
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, MapPin, CalendarDays, Check, Pin } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { Badge, VerifiedBadge } from '../ui/Badge'
import { cn, timeAgo } from '../../lib/cn'
import { useToast } from '../ui/Toast'

export default function PostCard({ post }) {
  const toast = useToast()
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(post.saved)
  const [votes, setVotes] = useState(null)

  return (
    <article className="card-interactive p-4 sm:p-5">
      <header className="flex items-center gap-3">
        <Avatar name={post.author} size="md" />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-sm font-bold text-ink">
            <span className="truncate">{post.author}</span> {post.verified && <VerifiedBadge />}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-ink-soft">
            {post.distance !== '—' && <><MapPin className="h-3 w-3 text-primary/70" /> {post.distance} •</>} {timeAgo(post.time)}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {post.pinned && <Badge tone="primary"><Pin className="h-3 w-3" /> Pinned</Badge>}
          {post.type && <Badge tone="neutral" className="hidden sm:inline-flex">{post.type}</Badge>}
          <button className="rounded-xl p-1.5 text-ink-soft transition hover:bg-canvas hover:text-ink" aria-label="Post options">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
      </header>

      <p className="mt-3 text-[15px] leading-relaxed text-ink">{post.content}</p>

      {post.image && typeof post.image === 'string' && (
        <div className="group relative mt-3.5 overflow-hidden rounded-xl border border-line/80 bg-canvas">
          <img
            src={post.image}
            alt={post.author}
            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-64"
            loading="lazy"
          />
        </div>
      )}

      {post.event && (
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-canvas/80 p-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/15 text-secondary-600">
              <CalendarDays className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink">{post.event.date}</p>
              <p className="text-xs font-medium text-ink-soft">{post.event.going} neighbours going</p>
            </div>
          </div>
          <button
            onClick={() => toast('RSVP confirmed — see you there!', { type: 'success' })}
            className="rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-sm shadow-primary/25 transition hover:bg-primary-600"
          >
            RSVP Now
          </button>
        </div>
      )}

      {post.poll && (
        <div className="mt-3.5 grid gap-2">
          {post.poll.map((opt) => {
            const show = votes != null
            return (
              <button
                key={opt.label}
                onClick={() => setVotes(opt.label)}
                className={cn(
                  'relative overflow-hidden rounded-xl border p-3 text-left text-sm transition',
                  votes === opt.label ? 'border-primary bg-primary/5' : 'border-line hover:border-primary/40',
                )}
              >
                {show && <span className="absolute inset-y-0 left-0 bg-primary/10 transition-all duration-500" style={{ width: `${opt.pct}%` }} />}
                <span className="relative flex items-center justify-between font-semibold text-ink">
                  <span className="flex items-center gap-1.5">
                    {votes === opt.label && <Check className="h-4 w-4 text-primary" />}
                    {opt.label}
                  </span>
                  {show && <span className="tabular text-xs font-bold text-primary">{opt.pct}%</span>}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {post.tag && <Badge tone="secondary" className="mt-3">{post.tag}</Badge>}

      <footer className="mt-4 flex items-center gap-1 border-t border-line pt-3 text-ink-soft">
        <button
          onClick={() => setLiked((l) => !l)}
          className={cn('flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-semibold transition hover:bg-canvas', liked && 'bg-danger/5 text-danger')}
        >
          <Heart className={cn('h-[18px] w-[18px]', liked && 'fill-danger')} />
          <span className="tabular">{post.likes + (liked ? 1 : 0)}</span>
        </button>
        <button className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-semibold transition hover:bg-canvas hover:text-ink">
          <MessageCircle className="h-[18px] w-[18px]" />
          <span className="tabular">{post.comments}</span>
        </button>
        <button
          onClick={() => toast('Link copied to share', { type: 'info' })}
          className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-semibold transition hover:bg-canvas hover:text-ink"
        >
          <Share2 className="h-[18px] w-[18px]" /> <span className="hidden sm:inline">Share</span>
        </button>
        <button
          onClick={() => setSaved((s) => !s)}
          aria-label="Bookmark post"
          className={cn('ml-auto rounded-xl p-1.5 transition hover:bg-canvas', saved && 'bg-primary/5 text-primary')}
        >
          <Bookmark className={cn('h-[18px] w-[18px]', saved && 'fill-primary')} />
        </button>
      </footer>
    </article>
  )
}
