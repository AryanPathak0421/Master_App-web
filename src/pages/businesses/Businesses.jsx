import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Store, MapPin, Star, Phone, MessageCircle, CalendarCheck, TrendingUp, Crown, Check } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Tabs, Segmented } from '../../components/ui/Tabs'
import { Badge, Rating } from '../../components/ui/Badge'
import { VisualBanner } from '../../components/ui/Banner'
import { SearchBar, Stat } from '../../components/ui/Misc'
import { useToast } from '../../components/ui/Toast'
import { businesses, businessCategories, businessPlans } from '../../mock/data'
import { cn, inr } from '../../lib/cn'

function BusinessCard({ b, onOpen }) {
  return (
    <div className="card-interactive group overflow-hidden">
      <div className="relative h-32 overflow-hidden bg-canvas">
        <img
          src={b.image}
          alt={b.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-transparent" />
        {b.promoted && (
          <Badge tone="secondary" className="absolute left-2.5 top-2.5 shadow-sm">
            <Crown className="h-3 w-3" /> Promoted
          </Badge>
        )}
        <Badge tone={b.open ? 'success' : 'neutral'} className="absolute right-2.5 top-2.5 shadow-sm">
          {b.open ? 'Open' : 'Closed'}
        </Badge>
      </div>
      <div className="p-4">
        <div className="-mt-9 relative mb-2 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-surface bg-primary text-white shadow-sm">
          <Store className="h-5 w-5" />
        </div>
        <h3 className="truncate font-bold text-ink">{b.name}</h3>
        <p className="text-xs font-medium text-ink-soft">{b.category}</p>
        <div className="mt-2.5 flex items-center justify-between">
          <Rating value={b.rating} count={b.reviews} />
          <span className="flex items-center gap-1 text-xs font-medium text-ink-soft">
            <MapPin className="h-3 w-3 text-primary" /> {b.distance}
          </span>
        </div>
        <Button full size="sm" variant="outline" className="mt-3" as={Link} to={`/app/businesses/${b.id}`}>View business</Button>
      </div>
    </div>
  )
}

function BusinessDashboard() {
  const toast = useToast()
  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Profile views" value="1,284" delta="+12%" icon={TrendingUp} tone="primary" />
        <Stat label="Leads" value="46" delta="+8%" icon={MessageCircle} tone="secondary" />
        <Stat label="Bookings" value="23" delta="+5%" icon={CalendarCheck} tone="success" />
        <Stat label="Rating" value="4.7" icon={Star} tone="warning" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-4 sm:p-5">
          <h3 className="mb-3 font-bold text-ink">Catalogue</h3>
          <div className="grid gap-2">
            {['Haircut — ₹200', 'Hair spa — ₹800', 'Beard styling — ₹150'].map((s) => (
              <div key={s} className="flex items-center justify-between rounded-xl border border-line p-2.5 text-sm">
                <span className="font-medium text-ink">{s}</span>
                <Button size="sm" variant="ghost">Edit</Button>
              </div>
            ))}
          </div>
          <Button size="sm" variant="soft" className="mt-3" onClick={() => toast('Add catalogue item', { type: 'info' })}>+ Add item</Button>
        </div>
        <div className="card p-4 sm:p-5">
          <h3 className="mb-3 font-bold text-ink">Recent enquiries</h3>
          <div className="grid gap-2">
            {['Riya K. — asked about hair spa', 'Arjun P. — booking for Sat 4 PM', 'Meera J. — price for bridal package'].map((s) => (
              <div key={s} className="flex items-center justify-between rounded-xl border border-line p-2.5 text-sm">
                <span className="text-ink">{s}</span>
                <Button size="sm" variant="ghost">Reply</Button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-bold text-ink">Subscription plans</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {businessPlans.map((p) => (
            <div key={p.name} className={cn('card p-5', p.popular && 'ring-2 ring-primary')}>
              {p.popular && <Badge tone="primary" className="mb-2">Most popular</Badge>}
              <p className="text-lg font-bold text-ink">{p.name}</p>
              <p className="tabular mt-1 text-2xl font-extrabold text-ink">{p.price === 0 ? 'Free' : inr(p.price)}<span className="text-sm font-normal text-ink-soft">{p.price ? '/mo' : ''}</span></p>
              <ul className="mt-3 grid gap-1.5 text-sm text-ink-soft">
                {p.features.map((f) => <li key={f} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {f}</li>)}
              </ul>
              <Button full variant={p.popular ? 'primary' : 'outline'} className="mt-4" onClick={() => toast(`${p.name} plan selected`, { type: 'success' })}>{p.price === 0 ? 'Current plan' : 'Upgrade'}</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Businesses() {
  const toast = useToast()
  const [mode, setMode] = useState('discover')
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [active, setActive] = useState(null)

  let list = businesses
  if (cat !== 'All') list = list.filter((b) => b.category === cat)
  if (q) list = list.filter((b) => b.name.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="grid gap-5">
      <PageHeader title="Local Businesses" subtitle="Discover shops & services nearby" icon={Store}
        actions={<Segmented options={[{ value: 'discover', label: 'Discover' }, { value: 'business', label: 'Business Mode' }]} value={mode} onChange={setMode} />} />

      {mode === 'business' ? <BusinessDashboard /> : (
        <>
          <VisualBanner
            compact
            image="/images/biz-grocery.jpg"
            eyebrow="Shop Local"
            title="Trusted neighbourhood stores & services"
            description="Browse verified grocers, salons, tutors, and electricians with direct booking and enquiries."
            tone="primary"
          />
          <SearchBar value={q} onChange={setQ} placeholder="Search businesses & services…" />
          <Tabs tabs={businessCategories} value={cat} onChange={setCat} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((b) => <BusinessCard key={b.id} b={b} onOpen={setActive} />)}
          </div>
        </>
      )}

      <Modal open={!!active} onClose={() => setActive(null)} size="lg" title={active?.name} subtitle={active?.category}
        footer={<div className="flex w-full gap-2">
          <Button variant="outline" className="flex-1" onClick={() => toast('Calling business…', { type: 'info' })}><Phone className="h-4 w-4" /> Call</Button>
          <Button variant="outline" className="flex-1" onClick={() => toast('Chat opened', { type: 'info' })}><MessageCircle className="h-4 w-4" /> Chat</Button>
          <Button className="flex-1" onClick={() => { toast('Appointment requested', { type: 'success' }); setActive(null) }}><CalendarCheck className="h-4 w-4" /> Book</Button>
        </div>}>
        {active && (
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-xl border border-line">
              <img src={active.image} alt={active.name} className="h-48 w-full object-cover" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Rating value={active.rating} count={active.reviews} />
              <Badge tone={active.open ? 'success' : 'neutral'}>{active.open ? 'Open now' : 'Closed'}</Badge>
              <Badge tone="neutral"><MapPin className="h-3 w-3" /> {active.distance}</Badge>
              {active.plan !== 'Free' && <Badge tone="warning"><Crown className="h-3 w-3" /> {active.plan}</Badge>}
            </div>
            <div><p className="mb-1 text-sm font-bold text-ink">About</p><p className="text-sm text-ink-soft">A trusted local {active.category.toLowerCase().replace(/s$/, '')} serving the neighbourhood. Quality service, fair prices and friendly staff.</p></div>
            <div className="grid grid-cols-2 gap-3 rounded-xl bg-canvas p-3 text-sm">
              <div><p className="text-ink-soft">Hours</p><p className="font-semibold text-ink">9 AM – 9 PM</p></div>
              <div><p className="text-ink-soft">Phone</p><p className="font-semibold text-ink">+91 98xxx xxxxx</p></div>
            </div>
            <div><p className="mb-2 text-sm font-bold text-ink">Products &amp; services</p>
              <div className="grid gap-2">{['Service A — ₹200', 'Service B — ₹500', 'Service C — ₹800'].map((s) => <div key={s} className="flex items-center justify-between rounded-lg border border-line p-2.5 text-sm"><span>{s}</span></div>)}</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
