import { useState } from 'react'
import { PartyPopper, Plus, MapPin, Users, CalendarDays, Lock } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Tabs } from '../../components/ui/Tabs'
import { Badge, VerifiedBadge } from '../../components/ui/Badge'
import { VisualBanner } from '../../components/ui/Banner'
import Avatar from '../../components/ui/Avatar'
import { Field, Input, Textarea, Select, ChipSelect, ImageUpload } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { parties } from '../../mock/data'
import { inr } from '../../lib/cn'

const typeTone = { Paid: 'primary', Potluck: 'secondary', Free: 'success' }

function PartyCard({ e, onJoin }) {
  const full = e.joined >= e.seats
  return (
    <div className="card-interactive group overflow-hidden">
      <div className="relative h-36 overflow-hidden bg-canvas">
        <img
          src={e.image}
          alt={e.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-transparent" />
        <Badge tone={typeTone[e.type]} className="absolute left-2.5 top-2.5 shadow-sm">
          {e.type}{e.type === 'Paid' ? ` • ${inr(e.fee)}` : ''}
        </Badge>
      </div>
      <div className="p-4">
        <h3 className="text-base font-bold text-ink line-clamp-1">{e.name}</h3>
        <div className="mt-1.5 flex items-center gap-2 text-sm text-ink-soft">
          <Avatar name={e.host} size="xs" />
          <span className="flex items-center gap-1">{e.host} {e.verified && <VerifiedBadge className="h-3.5 w-3.5" />}</span>
        </div>
        <div className="mt-3 grid gap-1.5 text-xs font-medium text-ink-soft sm:text-sm">
          <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-primary" /> {e.date} • {e.time}</span>
          <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-primary" /> {e.area} <Lock className="h-3 w-3" /> <span className="text-xs">address after approval</span></span>
          <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-primary" /> {e.joined}/{e.seats} joined</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${(e.joined / e.seats) * 100}%` }} />
        </div>
        <Button full className="mt-3.5" variant={full ? 'outline' : 'primary'} onClick={() => onJoin(e)}>
          {full ? 'Join waitlist' : e.type === 'Paid' ? `Join • ${inr(e.fee)}` : 'Request to join'}
        </Button>
      </div>
    </div>
  )
}

export default function Parties() {
  const toast = useToast()
  const [tab, setTab] = useState('All')
  const [createOpen, setCreateOpen] = useState(false)
  const [join, setJoin] = useState(null)

  const tabs = ['All', 'This weekend', 'Free', 'Potluck', 'Paid']
  let list = parties
  if (tab === 'Free') list = parties.filter((e) => e.type === 'Free')
  else if (tab === 'Potluck') list = parties.filter((e) => e.type === 'Potluck')
  else if (tab === 'Paid') list = parties.filter((e) => e.type === 'Paid')

  return (
    <div className="grid gap-5">
      <PageHeader title="Neighbour Parties" subtitle="Host & join get-togethers nearby" gif="/media/celebration-motion.gif" tone="secondary"
        actions={<Button variant="secondary" onClick={() => setCreateOpen(true)}><Plus className="h-4 w-4" /> Host a party</Button>} />

      <VisualBanner
        compact
        image="/images/banner-parties.jpg"
        gif="/media/celebration-motion.gif"
        eyebrow="Social Calendar"
        title="Rooftop evenings, potlucks & board games"
        description="Exact home addresses stay private until the host approves your request."
        tone="primary"
      />

      <Tabs tabs={tabs} value={tab} onChange={setTab} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((e) => <PartyCard key={e.id} e={e} onJoin={setJoin} />)}
      </div>

      {/* Host modal */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Host a party" subtitle="Your exact address stays hidden until you approve guests" size="lg"
        footer={<><Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button><Button variant="secondary" onClick={() => { toast('Your party is live!', { type: 'success' }); setCreateOpen(false) }}>Publish party</Button></>}>
        <div className="grid gap-4">
          <Field label="Cover images"><ImageUpload max={3} value={[]} onChange={() => {}} /></Field>
          <Field label="Party title" required><Input placeholder="e.g. Rooftop BBQ & Music Night" /></Field>
          <Field label="Description"><Textarea rows={2} placeholder="What's the vibe, what to expect…" /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category"><Select>{['Music', 'Food', 'Games', 'Festival', 'Kids', 'Other'].map((c) => <option key={c}>{c}</option>)}</Select></Field>
            <Field label="Capacity"><Input inputMode="numeric" placeholder="25" /></Field>
            <Field label="Date"><Input type="date" /></Field>
            <Field label="Time"><Input placeholder="7:00 PM" /></Field>
          </div>
          <Field label="Entry type"><ChipSelect options={['Free', 'Potluck', 'Paid']} value="Free" onChange={() => {}} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Entry fee (₹, if paid)"><Input inputMode="numeric" placeholder="300" /></Field>
            <Field label="Plus-one allowed?"><Select><option>No</option><option>Yes, 1 guest</option></Select></Field>
          </div>
          <Field label="House rules & food preferences"><Textarea rows={2} placeholder="e.g. No smoking indoors, veg-only…" /></Field>
        </div>
      </Modal>

      {/* Join modal */}
      <Modal open={!!join} onClose={() => setJoin(null)} title="Request to join" subtitle={join?.name} size="sm"
        footer={<><Button variant="outline" onClick={() => setJoin(null)}>Cancel</Button><Button onClick={() => { toast(join?.type === 'Paid' ? 'Payment successful — request sent to host' : 'Join request sent to host', { type: 'success' }); setJoin(null) }}>{join?.type === 'Paid' ? `Pay ${inr(join?.fee)} & join` : 'Send request'}</Button></>}>
        {join && (
          <div className="grid gap-3">
            <div className="rounded-xl bg-canvas p-3 text-sm"><p className="font-bold text-ink">{join.name}</p><p className="text-ink-soft">{join.date} • {join.time} • {join.area}</p></div>
            <div className="flex items-start gap-2 rounded-xl bg-primary/5 p-3 text-xs text-primary"><Lock className="mt-0.5 h-4 w-4 shrink-0" /> The exact address and host contact are shared only after the host approves your request.</div>
            <Field label="Message to host (optional)"><Textarea rows={2} placeholder="Excited to join! …" /></Field>
          </div>
        )}
      </Modal>
    </div>
  )
}
