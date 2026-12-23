import { Link } from 'react-router-dom'
import { MapPin, TrendingUp, CalendarDays, Siren, ArrowRight } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { peopleNearby, parties, communityPosts } from '../../mock/data'

function Panel({ title, icon: Icon, action, children }) {
  return (
    <section className="card p-4">
      <div className="mb-3.5 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-3.5 w-3.5" />
          </span>
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  )
}

export default function RightRail() {
  return (
    <aside className="hidden w-[308px] shrink-0 xl:block">
      <div className="sticky top-[84px] flex flex-col gap-4 pb-6">
        {/* Compact neighbourhood spotlight banner */}
        <Link
          to="/app/food"
          className="group relative overflow-hidden rounded-2xl border border-line bg-dark p-4 text-white shadow-card"
        >
          <img
            src="/images/banner-food.jpg"
            alt="Homemade meals near you"
            className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/60 to-transparent" />
          <div className="relative flex items-end justify-between gap-2 pt-10">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-secondary-300">Chef Spotlight</p>
              <p className="text-sm font-extrabold leading-snug">Fresh homemade meals nearby</p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>

        <Panel title="People nearby" icon={MapPin} action={<Link to="/app/map" className="text-xs font-bold text-primary hover:underline">See map</Link>}>
          <ul className="flex flex-col gap-3">
            {peopleNearby.slice(0, 4).map((p) => (
              <li key={p.id} className="flex items-center gap-3">
                <Avatar name={p.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{p.name}</p>
                  <p className="text-xs text-ink-soft">{p.distance} • {p.mutual} mutual</p>
                </div>
                <button className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary transition hover:bg-primary hover:text-white">
                  Connect
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Upcoming events" icon={CalendarDays} action={<Link to="/app/parties" className="text-xs font-bold text-primary hover:underline">All</Link>}>
          <ul className="flex flex-col gap-3">
            {parties.slice(0, 3).map((e) => (
              <li key={e.id} className="flex items-start gap-3">
                <img src={e.image} alt={e.name} className="h-11 w-11 shrink-0 rounded-xl object-cover border border-line" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{e.name}</p>
                  <p className="text-xs text-ink-soft">{e.date} • {e.joined}/{e.seats} joined</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Trending discussions" icon={TrendingUp}>
          <ul className="flex flex-col gap-3">
            {communityPosts.filter((p) => p.category === 'Discussions').map((p) => (
              <li key={p.id} className="rounded-xl bg-canvas/80 p-2.5 text-sm">
                <p className="line-clamp-2 font-medium text-ink">{p.content}</p>
                <p className="mt-1 text-xs font-semibold text-primary">{p.comments} comments</p>
              </li>
            ))}
          </ul>
        </Panel>

        <section className="card overflow-hidden border-danger/30">
          <div className="bg-danger/[0.06] p-4">
            <div className="flex items-center gap-2.5">
              <img src="/media/shield-pulse.gif" alt="" className="h-8 w-8 rounded-lg" />
              <div>
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-danger">
                  <Siren className="h-4 w-4" /> Emergency info
                </h3>
                <p className="text-[11px] text-ink-soft">Official helplines — call first.</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <a href="tel:112" className="flex-1 rounded-xl bg-danger py-2 text-center text-xs font-bold text-white shadow-sm shadow-danger/25 transition hover:brightness-95">
                112 Emergency
              </a>
              <a href="tel:108" className="flex-1 rounded-xl border border-danger/30 bg-surface py-2 text-center text-xs font-bold text-danger transition hover:bg-danger/5">
                108 Ambulance
              </a>
            </div>
          </div>
        </section>
      </div>
    </aside>
  )
}
