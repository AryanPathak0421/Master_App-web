import { useState } from 'react'
import {
  Users, Utensils, Tag, ShoppingCart, Truck, CalendarDays, Heart, Store, Check, X, Eye,
  AlertTriangle, Flag, Settings2, Ban, ShieldCheck,
} from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Tabs } from '../../components/ui/Tabs'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { DataTable } from '../../components/ui/Table'
import { Toggle, Field, Input } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import {
  communityPosts, foodListings, marketplaceListings, marketRuns, luggageTrips, parties,
  besties, businesses, reportQueue,
} from '../../mock/data'
import { inr, timeAgo, cn } from '../../lib/cn'

const CONFIG = {
  community: {
    title: 'Community Management', icon: Users,
    stats: [['Total posts', '12,840'], ['Reported', '14'], ['Groups', '186'], ['Polls', '92']],
    tabs: ['Posts', 'Reported', 'Controls'],
    settings: ['Pin notices to area feeds', 'Enable banned-word filter', 'Require approval for announcements', 'Allow anonymous Lost & Found'],
  },
  food: {
    title: 'Food Management', icon: Utensils,
    stats: [['Listings', '864'], ['Pending chefs', '12'], ['Complaints', '6'], ['Commission', '10%']],
    tabs: ['Listings', 'Chef approvals', 'Controls'],
    settings: ['Require FSSAI for Gold chefs', 'Auto-expire past expiry time', 'Enforce food-safety acknowledgement', 'Allow free surplus claims'],
  },
  marketplace: {
    title: 'Buy & Sell Management', icon: Tag,
    stats: [['Listings', '5,632'], ['Pending', '28'], ['Flagged', '11'], ['Commission', '2%']],
    tabs: ['Listings', 'Report queue', 'Controls'],
    settings: ['Block prohibited items (medicines, weapons)', 'Require approval for vehicles', 'Auto-flag duplicate listings', 'Enable boosted listings'],
  },
  'market-run': {
    title: 'Market Run Management', icon: ShoppingCart,
    stats: [['Active trips', '142'], ['Runners', '318'], ['Complaints', '4'], ['Fee cap', inr(100)]],
    tabs: ['Trips', 'Runners', 'Controls'],
    settings: ['Enforce runner service-fee cap', 'Require bill photo before handover', 'Block restricted items', 'Enable OTP handover'],
  },
  luggage: {
    title: 'Share Luggage Management', icon: Truck,
    stats: [['Active trips', '86'], ['Pending KYC', '9'], ['Disputes', '2'], ['Platform fee', '5%']],
    tabs: ['Trips', 'KYC verification', 'Controls'],
    settings: ['Mandatory traveller KYC', 'Require sealed-package photo', 'Hold payment until delivery OTP', 'Block prohibited items'],
  },
  parties: {
    title: 'Party Management', icon: CalendarDays,
    stats: [['Events', '248'], ['Hosts', '164'], ['Reports', '3'], ['Listing fee', inr(0)]],
    tabs: ['Events', 'Approvals', 'Controls'],
    settings: ['Hide exact address until approval', 'Require approval for paid events', 'Enable waitlists', 'Charge event listing fee'],
  },
  bestie: {
    title: 'Bestie Management', icon: Heart,
    stats: [['Connections', '3,420'], ['Pending', '128'], ['Circle limit', '10'], ['Abuse reports', '1']],
    tabs: ['Connections', 'Criteria', 'Controls'],
    settings: ['3-month continuous connection rule', 'Max 10 besties per member', 'Enable milestone reminders', 'Allow pause / hide'],
  },
  businesses: {
    title: 'Business Management', icon: Store,
    stats: [['Businesses', '2,118'], ['Pending approval', '24'], ['Subscriptions', '1,284'], ['Featured', '86']],
    tabs: ['Businesses', 'Approvals', 'Controls'],
    settings: ['Require KYC / documents', 'Admin approval before listing', 'Enable featured placement', 'Allow promoted posts'],
  },
}

function RowList({ moduleKey }) {
  const rows = {
    community: communityPosts.map((p) => ({ id: p.id, main: p.content.slice(0, 48) + '…', sub: `${p.author} • ${p.category}`, meta: `${p.likes} likes`, status: 'Active' })),
    food: foodListings.map((f) => ({ id: f.id, main: f.dish, sub: `${f.chef} • ${f.diet}`, meta: f.free ? 'Free' : inr(f.price), status: f.plates > 0 ? 'Active' : 'Expired' })),
    marketplace: marketplaceListings.map((m) => ({ id: m.id, main: m.title, sub: `${m.seller} • ${m.category}`, meta: inr(m.price), status: 'Active' })),
    'market-run': marketRuns.map((r) => ({ id: r.id, main: r.runner, sub: `${r.person} • ${r.destination}`, meta: `${r.slots - r.used} slots`, status: 'Active' })),
    luggage: luggageTrips.map((t) => ({ id: t.id, main: `${t.from} → ${t.to}`, sub: `${t.traveller} • ${t.mode}`, meta: inr(t.price), status: t.kyc ? 'Approved' : 'Pending' })),
    parties: parties.map((e) => ({ id: e.id, main: e.name, sub: `${e.host} • ${e.area}`, meta: e.type, status: 'Active' })),
    bestie: besties.map((b) => ({ id: b.id, main: b.name, sub: `Month ${b.months} of 3`, meta: `${b.interactions} interactions`, status: b.status === 'Bestie' ? 'Active' : 'Pending' })),
    businesses: businesses.map((b) => ({ id: b.id, main: b.name, sub: `${b.category} • ${b.plan}`, meta: `${b.rating} rating`, status: b.open ? 'Active' : 'Closed' })),
  }[moduleKey] || []

  const toast = useToast()
  const columns = [
    { key: 'main', header: 'Item', render: (r) => <div><p className="font-semibold text-ink">{r.main}</p><p className="text-xs text-ink-soft">{r.sub}</p></div> },
    { key: 'meta', header: 'Details', render: (r) => <span className="text-ink-soft">{r.meta}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'actions', header: '', render: (r) => (
      <div className="flex justify-end gap-1">
        <Button size="sm" variant="ghost" onClick={() => toast('Opened for review', { type: 'info' })}><Eye className="h-4 w-4" /></Button>
        <Button size="sm" variant="ghost" className="text-danger" onClick={() => toast('Item hidden', { type: 'success' })}><Ban className="h-4 w-4" /></Button>
      </div>
    )},
  ]
  return <DataTable columns={columns} rows={rows} />
}

function Approvals({ label }) {
  const toast = useToast()
  const pending = [
    { id: 'a1', name: 'Imran Khan', detail: 'Gold Chef application • FSSAI uploaded' },
    { id: 'a2', name: 'Fresh Mart Grocery', detail: 'Business KYC • GST + shop photo' },
    { id: 'a3', name: 'Rahul S.', detail: 'Traveller KYC • Aadhaar verified' },
  ]
  return (
    <div className="grid gap-3">
      {pending.map((p) => (
        <div key={p.id} className="card flex items-center gap-3 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10 text-[#9a6a12]"><ShieldCheck className="h-5 w-5" /></div>
          <div className="flex-1"><p className="font-semibold text-ink">{p.name}</p><p className="text-sm text-ink-soft">{p.detail}</p></div>
          <Button size="sm" variant="outline" className="text-danger" onClick={() => toast('Rejected', { type: 'info' })}><X className="h-4 w-4" /> Reject</Button>
          <Button size="sm" variant="success" onClick={() => toast(`${label} approved`, { type: 'success' })}><Check className="h-4 w-4" /> Approve</Button>
        </div>
      ))}
    </div>
  )
}

function ReportQueueView() {
  const toast = useToast()
  const tone = { high: 'danger', medium: 'warning', low: 'neutral' }
  return (
    <div className="grid gap-3">
      {reportQueue.map((r) => (
        <div key={r.id} className="card p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2"><Flag className="h-4 w-4 text-danger" /><div><p className="font-semibold text-ink">{r.reason}</p><p className="text-xs text-ink-soft">{r.type} • {r.module} • by {r.reporter}</p></div></div>
            <Badge tone={tone[r.severity]}>{r.severity}</Badge>
          </div>
          <p className="mt-2 rounded-lg bg-canvas p-2.5 text-sm text-ink">"{r.content}"</p>
          <div className="mt-3 flex justify-end gap-2">
            <Button size="sm" variant="ghost" onClick={() => toast('Marked safe', { type: 'info' })}>Dismiss</Button>
            <Button size="sm" variant="outline" onClick={() => toast('Warning issued', { type: 'info' })}>Warn</Button>
            <Button size="sm" variant="danger" onClick={() => toast('Content removed', { type: 'success' })}>Remove</Button>
          </div>
        </div>
      ))}
    </div>
  )
}

function ControlsView({ settings }) {
  const toast = useToast()
  const [state, setState] = useState(settings.map((_, i) => i < 3))
  return (
    <div className="grid gap-4">
      <div className="card divide-y divide-line">
        {settings.map((s, i) => (
          <div key={s} className="p-4"><Toggle label={s} checked={state[i]} onChange={(v) => { setState((st) => st.map((x, idx) => (idx === i ? v : x))); toast('Setting updated', { type: 'success' }) }} /></div>
        ))}
      </div>
      <div className="card p-4">
        <h4 className="mb-3 text-sm font-bold text-ink">Configurable values</h4>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Commission (%)"><Input inputMode="numeric" placeholder="10" /></Field>
          <Field label="Listing expiry (days)"><Input inputMode="numeric" placeholder="30" /></Field>
          <Field label="Matching radius (km)"><Input inputMode="numeric" placeholder="3" /></Field>
        </div>
        <Button size="sm" className="mt-4" onClick={() => toast('Configuration saved', { type: 'success' })}>Save configuration</Button>
      </div>
    </div>
  )
}

export default function ModuleManager({ moduleKey }) {
  const cfg = CONFIG[moduleKey]
  const [tab, setTab] = useState(cfg.tabs[0])

  return (
    <div className="grid gap-5">
      <PageHeader title={cfg.title} subtitle="Review, moderate and configure" icon={cfg.icon} />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cfg.stats.map(([l, v]) => (<div key={l} className="card p-4"><p className="text-xl font-extrabold text-ink">{v}</p><p className="text-xs text-ink-soft">{l}</p></div>))}
      </div>

      <Tabs tabs={cfg.tabs} value={tab} onChange={setTab} />

      {renderTab(tab, cfg, moduleKey)}
    </div>
  )
}

function renderTab(tab, cfg, moduleKey) {
  // First tab: the primary listing
  if (tab === cfg.tabs[0]) return <div className="card p-4 sm:p-5"><RowList moduleKey={moduleKey} /></div>
  // Settings-style tabs
  if (tab === 'Controls' || tab === 'Criteria') return <ControlsView settings={cfg.settings} />
  // Secondary tab varies by module
  if (/report|queue/i.test(tab)) return <ReportQueueView />
  if (tab === 'Runners') return <div className="card p-4 sm:p-5"><RowList moduleKey={moduleKey} /></div>
  return <Approvals label={tab} />
}
