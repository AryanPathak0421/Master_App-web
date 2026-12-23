import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity as ActivityIcon, ShoppingBag, UtensilsCrossed, Siren, Bookmark, Wallet, ChevronRight, ArrowRight } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { Tabs } from '../components/ui/Tabs'
import { Badge, StatusBadge } from '../components/ui/Badge'
import { EmptyState } from '../components/ui/Misc'
import { useApp } from '../context/AppContext'
import { marketplaceListings, sosRequests, transactions } from '../mock/data'
import { inr } from '../lib/cn'

export default function Activity() {
  const { orders } = useApp()
  const [tab, setTab] = useState('Orders')
  const tabs = ['Orders', 'My Listings', 'Requests', 'Saved', 'Transactions']

  return (
    <div className="grid min-w-0 grid-cols-1 gap-5">
      <PageHeader title="My Activity" subtitle="Everything you're doing across modules" icon={ActivityIcon} />
      <Tabs tabs={tabs} value={tab} onChange={setTab} />

      {tab === 'Orders' && (
        <div className="grid min-w-0 grid-cols-1 gap-3">
          {orders.map((o) => (
            <Link key={o.id} to={`/app/orders/${o.id}`} className="card-interactive flex items-center gap-3 p-4">
              <img src={o.image} alt={o.title} className="h-12 w-12 shrink-0 rounded-xl object-cover border border-line" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-ink">{o.title}</p>
                <p className="truncate text-sm text-ink-soft">{o.seller} • {inr(o.total)} • {o.eta}</p>
              </div>
              <StatusBadge status={o.statusIndex >= 3 ? 'Completed' : 'On the Way'} />
              <ChevronRight className="h-4 w-4 shrink-0 text-ink-soft" />
            </Link>
          ))}
        </div>
      )}

      {tab === 'My Listings' && (
        <div className="grid min-w-0 grid-cols-1 gap-3">
          {marketplaceListings.slice(0, 3).map((m) => (
            <Link key={m.id} to={`/app/marketplace/${m.id}`} className="card-interactive flex items-center gap-3 p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><ShoppingBag className="h-5 w-5" /></span>
              <div className="min-w-0 flex-1"><p className="truncate font-semibold text-ink">{m.title}</p><p className="text-sm text-ink-soft">{inr(m.price)} • {m.condition}</p></div>
              <Badge tone="success">Active</Badge>
            </Link>
          ))}
        </div>
      )}

      {tab === 'Requests' && (
        <div className="grid min-w-0 grid-cols-1 gap-3">
          {sosRequests.slice(0, 2).map((s) => (
            <Link key={s.id} to="/app/sos" className="card-interactive flex items-center gap-3 p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-danger/10 text-danger"><Siren className="h-5 w-5" /></span>
              <div className="min-w-0 flex-1"><p className="truncate font-semibold text-ink">{s.title}</p><p className="text-sm text-ink-soft">{s.category} • {s.helpers} helping</p></div>
              <StatusBadge status={s.status} />
            </Link>
          ))}
        </div>
      )}

      {tab === 'Saved' && (
        <EmptyState icon={Bookmark} title="Nothing saved yet" message="Items you bookmark across the app appear here." action={<Link to="/app/marketplace" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">Browse marketplace <ArrowRight className="h-3.5 w-3.5" /></Link>} />
      )}

      {tab === 'Transactions' && (
        <div className="grid min-w-0 grid-cols-1 gap-3">
          {transactions.slice(0, 4).map((t) => (
            <Link to="/app/payments" key={t.id} className="card-interactive flex items-center gap-3 p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Wallet className="h-5 w-5" /></span>
              <div className="min-w-0 flex-1"><p className="truncate font-semibold text-ink">{t.ref}</p><p className="text-sm text-ink-soft">{t.date}</p></div>
              <span className="tabular font-bold text-ink">{inr(t.amount)}</span>
              <ChevronRight className="h-4 w-4 text-ink-soft" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
