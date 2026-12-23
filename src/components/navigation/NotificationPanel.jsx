import { Siren, UtensilsCrossed, Heart, Tag, Bell } from 'lucide-react'
import Drawer from '../ui/Drawer'
import { notifications } from '../../mock/data'
import { timeAgo } from '../../lib/cn'

const icons = { sos: Siren, food: UtensilsCrossed, bestie: Heart, market: Tag }
const tones = { sos: 'bg-danger/10 text-danger', food: 'bg-secondary/10 text-secondary-600', bestie: 'bg-primary/10 text-primary', market: 'bg-success/10 text-success' }

export default function NotificationPanel({ open, onClose }) {
  return (
    <Drawer open={open} onClose={onClose} title="Notifications">
      <div className="flex flex-col gap-1">
        {notifications.map((n) => {
          const Icon = icons[n.type] || Bell
          return (
            <button
              key={n.id}
              className="flex items-start gap-3 rounded-xl p-3 text-left transition hover:bg-canvas"
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tones[n.type]}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{n.title}</p>
                <p className="text-sm text-ink-soft">{n.body}</p>
                <p className="mt-0.5 text-xs text-ink-soft/70">{timeAgo(n.time)}</p>
              </div>
              {n.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
            </button>
          )
        })}
      </div>
    </Drawer>
  )
}
