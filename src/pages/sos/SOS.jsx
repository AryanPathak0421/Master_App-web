import { useState } from 'react'
import {
  Siren, Phone, Plus, Clock, MapPin, MessageCircle, Check, HandCoins, HelpCircle,
  ShieldAlert, Radio, ChevronRight,
} from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Tabs } from '../../components/ui/Tabs'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { Field, Input, Textarea, Select, ChipSelect, ImageUpload } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { sosRequests, sosCategories, sosStatusFlow } from '../../mock/data'
import { cn, inr, timeAgo } from '../../lib/cn'

const urgencyTone = { Emergency: 'danger', Urgent: 'secondary', Normal: 'neutral' }

function RequestCard({ r, onOpen }) {
  const toast = useToast()
  return (
    <div className={cn('card-interactive overflow-hidden', r.urgency === 'Emergency' && 'border-danger/40')}>
      <div className={cn('h-1', r.urgency === 'Emergency' ? 'bg-danger' : r.urgency === 'Urgent' ? 'bg-secondary' : 'bg-line')} />
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-ink">{r.title}</h3>
              <Badge tone={urgencyTone[r.urgency]}>{r.urgency}</Badge>
            </div>
            <p className="mt-0.5 text-xs font-medium text-ink-soft">{r.category}</p>
          </div>
          <div className="tabular flex shrink-0 items-center gap-1 rounded-lg bg-canvas px-2.5 py-1 text-xs font-bold text-ink">
            <Clock className="h-3.5 w-3.5 text-danger" /> {r.expiresIn}
          </div>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-ink">{r.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-soft">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-primary" /> {r.distance}</span>
          <span>{timeAgo(r.time)}</span>
          {r.tip > 0 && <span className="flex items-center gap-1 font-semibold text-success"><HandCoins className="h-3.5 w-3.5" /> {inr(r.tip)} tip</span>}
          <StatusBadge status={r.status} />
          <span className="flex items-center gap-1 font-medium"><Radio className="h-3 w-3 text-success" /> {r.helpers} helping</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button size="sm" onClick={() => toast('You accepted this request — chat opened', { type: 'success' })}><Check className="h-4 w-4" /> Accept</Button>
          <Button size="sm" variant="outline" onClick={() => onOpen(r)}><HandCoins className="h-4 w-4" /> Counter offer</Button>
          <Button size="sm" variant="ghost" onClick={() => toast('Question sent to requester', { type: 'info' })}><HelpCircle className="h-4 w-4" /> Ask</Button>
          <Button size="sm" variant="ghost"><MessageCircle className="h-4 w-4" /> Chat</Button>
        </div>
      </div>
    </div>
  )
}

export default function SOS() {
  const toast = useToast()
  const [tab, setTab] = useState('All')
  const [createOpen, setCreateOpen] = useState(false)
  const [counter, setCounter] = useState(null)
  const [form, setForm] = useState({ title: '', category: 'Groceries', description: '', qty: '', amount: '', urgency: 'Normal', by: '', delivery: 'Pickup', imgs: [] })
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const list = tab === 'All' ? sosRequests : sosRequests.filter((r) => r.category === tab || (tab === 'Emergency' && r.urgency === 'Emergency'))

  return (
    <div className="grid gap-5">
      <PageHeader title="Instant Requirement & SOS" subtitle="Urgent help, matched with neighbours in real time" gif="/media/radar-live.gif" tone="danger"
        actions={<Button variant="danger" onClick={() => setCreateOpen(true)}><Plus className="h-4 w-4" /> New request</Button>} />

      {/* Emergency shortcuts */}
      <div className="card border-danger/30 bg-danger/[0.04] p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3 flex-1">
            <img src="/media/shield-pulse.gif" alt="" className="h-11 w-11 shrink-0 rounded-xl bg-surface p-1 shadow-sm" />
            <div>
              <p className="flex items-center gap-1.5 text-sm font-bold text-ink">
                <ShieldAlert className="h-4 w-4 text-danger" /> In a real emergency, call official services first
              </p>
              <p className="mt-0.5 text-xs text-ink-soft">Appzeto SOS is neighbour help — never a replacement for official emergency responders.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="tel:112" className="flex items-center gap-2 rounded-xl bg-danger px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-danger/25 transition hover:brightness-95"><Phone className="h-4 w-4" /> 112 Emergency</a>
            <a href="tel:108" className="flex items-center gap-2 rounded-xl border border-danger/40 bg-surface px-4 py-2.5 text-sm font-bold text-danger transition hover:bg-danger/5"><Phone className="h-4 w-4" /> 108 Ambulance</a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[['Urgent near me', sosRequests.length, 'text-danger'], ['Neighbours online', 342, 'text-success'], ['Helped this week', 18, 'text-primary']].map(([l, v, c]) => (
          <div key={l} className="card p-4 text-center sm:text-left">
            <p className={cn('tabular text-2xl font-extrabold', c)}>{v}</p>
            <p className="text-xs font-medium text-ink-soft sm:text-sm">{l}</p>
          </div>
        ))}
      </div>

      <Tabs tabs={['All', 'Emergency', ...sosCategories.slice(0, 6)]} value={tab} onChange={setTab} />

      <div className="grid gap-4 md:grid-cols-2">
        {list.map((r) => <RequestCard key={r.id} r={r} onOpen={setCounter} />)}
      </div>

      {/* Status flow explainer */}
      <div className="card p-5">
        <h3 className="mb-4 text-sm font-bold text-ink">How a request flows</h3>
        <div className="flex flex-wrap items-center gap-2">
          {sosStatusFlow.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full border border-line bg-canvas/70 px-3 py-1.5 text-xs font-semibold text-ink">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">{i + 1}</span>{s}
              </span>
              {i < sosStatusFlow.length - 1 && <ChevronRight className="h-4 w-4 text-ink-soft/50" />}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-soft">Handover is confirmed with a one-time OTP. Unmatched requests re-broadcast and expire automatically.</p>
      </div>

      {/* Create request modal */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create a help request" subtitle="Nearby neighbours will be notified instantly" size="md"
        footer={<><Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={() => { if (!form.title.trim()) return toast('Add a title', { type: 'warning' }); toast('Request posted — matching neighbours now', { type: 'success' }); setCreateOpen(false) }}>Post request</Button></>}>
        <div className="grid gap-4">
          <Field label="What do you need?" required><Input placeholder="e.g. Need a vehicle to reach hospital" value={form.title} onChange={(e) => set('title', e.target.value)} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category"><Select value={form.category} onChange={(e) => set('category', e.target.value)}>{sosCategories.map((c) => <option key={c}>{c}</option>)}</Select></Field>
            <Field label="Quantity"><Input placeholder="e.g. 2 packets" value={form.qty} onChange={(e) => set('qty', e.target.value)} /></Field>
          </div>
          <Field label="Description"><Textarea rows={3} placeholder="Add details that help neighbours respond…" value={form.description} onChange={(e) => set('description', e.target.value)} /></Field>
          <Field label="Urgency"><ChipSelect options={['Normal', 'Urgent', 'Emergency']} value={form.urgency} onChange={(v) => set('urgency', v)} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Offered amount / tip (optional)"><Input inputMode="numeric" placeholder="₹" value={form.amount} onChange={(e) => set('amount', e.target.value)} /></Field>
            <Field label="Required by"><Input placeholder="e.g. Within 30 min" value={form.by} onChange={(e) => set('by', e.target.value)} /></Field>
          </div>
          <Field label="Pickup or delivery"><ChipSelect options={['Pickup', 'Delivery']} value={form.delivery} onChange={(v) => set('delivery', v)} /></Field>
          <Field label="Photo (optional)"><ImageUpload max={1} value={form.imgs} onChange={(v) => set('imgs', v)} /></Field>
          <div className="flex items-start gap-2 rounded-xl bg-canvas p-3 text-xs text-ink-soft">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-danger" /> Medicines and prescription drugs are not supported. For medical emergencies, call 112 / 108.
          </div>
        </div>
      </Modal>

      {/* Counter offer modal */}
      <Modal open={!!counter} onClose={() => setCounter(null)} title="Make a counter offer" size="sm"
        footer={<><Button variant="outline" onClick={() => setCounter(null)}>Cancel</Button><Button onClick={() => { toast('Counter offer sent', { type: 'success' }); setCounter(null) }}>Send offer</Button></>}>
        {counter && (
          <div className="grid gap-4">
            <div className="rounded-xl bg-canvas p-3"><p className="text-sm font-semibold text-ink">{counter.title}</p><p className="text-xs text-ink-soft">{counter.requester} • {counter.distance}</p></div>
            <Field label="Your offer amount"><Input inputMode="numeric" placeholder={`Current: ${inr(counter.tip)}`} /></Field>
            <Field label="Message"><Textarea rows={2} placeholder="I can help — can do this for…" /></Field>
          </div>
        )}
      </Modal>
    </div>
  )
}
