import { useState } from 'react'
import { ShoppingCart, Plus, Trash2, ChevronRight } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Segmented } from '../../components/ui/Tabs'
import { Badge, Rating } from '../../components/ui/Badge'
import { VisualBanner } from '../../components/ui/Banner'
import Avatar from '../../components/ui/Avatar'
import { Field, Input, Textarea } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { marketRuns, marketRunStatus } from '../../mock/data'
import { cn, inr } from '../../lib/cn'

function StatusFlow({ current = 2 }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {marketRunStatus.map((s, i) => (
        <div key={s} className="flex items-center gap-1.5">
          <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-semibold', i <= current ? 'bg-primary text-white' : 'bg-canvas text-ink-soft')}>{s}</span>
          {i < marketRunStatus.length - 1 && <ChevronRight className="h-3 w-3 text-ink-soft/40" />}
        </div>
      ))}
    </div>
  )
}

export default function MarketRun() {
  const toast = useToast()
  const [mode, setMode] = useState('browse')
  const [createOpen, setCreateOpen] = useState(false)
  const [joinRun, setJoinRun] = useState(null)
  const [items, setItems] = useState([{ name: '', qty: '', brand: '' }])

  const addItem = () => setItems((it) => [...it, { name: '', qty: '', brand: '' }])
  const rmItem = (i) => setItems((it) => it.filter((_, idx) => idx !== i))
  const setItem = (i, k, v) => setItems((it) => it.map((x, idx) => (idx === i ? { ...x, [k]: v } : x)))

  return (
    <div className="grid gap-5">
      <PageHeader title="Market Run" subtitle="Neighbours shopping together" gif="/media/courier-route.gif" tone="success"
        actions={<Segmented options={[{ value: 'browse', label: 'Find a run' }, { value: 'runner', label: 'Be a runner' }]} value={mode} onChange={setMode} />} />

      <VisualBanner
        compact
        image="/images/biz-grocery.jpg"
        gif="/media/courier-route.gif"
        eyebrow="Shared Errands"
        title="Save trips, share grocery & mandi runs"
        description="Send your shopping list with a neighbour already heading to the market — bill verified before OTP handover."
        tone="success"
      />

      {mode === 'runner' ? (
        <div className="card p-6 text-center">
          <img src="/media/courier-route.gif" alt="" className="mx-auto mb-3 h-16 w-24 object-contain" />
          <h3 className="text-lg font-bold text-ink">Create a market trip</h3>
          <p className="mx-auto mt-1 max-w-sm text-sm text-ink-soft">Heading to the market? Carry shopping lists for your neighbours and earn a service fee.</p>
          <Button className="mt-4" onClick={() => setCreateOpen(true)}><Plus className="h-4 w-4" /> Start a trip</Button>
        </div>
      ) : (
        <div className="grid gap-4">
          {marketRuns.map((r) => (
            <div key={r.id} className="card-interactive p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar name={r.person} size="md" />
                  <div>
                    <h3 className="font-bold text-ink">{r.runner}</h3>
                    <p className="flex items-center gap-1.5 text-sm text-ink-soft">{r.person} • <Rating value={r.rating} /></p>
                  </div>
                </div>
                <Badge tone={r.slots - r.used > 0 ? 'success' : 'danger'}>{r.slots - r.used} slots left</Badge>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 rounded-xl bg-canvas p-3 text-sm sm:grid-cols-4">
                <div><p className="text-xs text-ink-soft">Destination</p><p className="font-semibold text-ink">{r.destination}</p></div>
                <div><p className="text-xs text-ink-soft">Leaving</p><p className="font-semibold text-ink">{r.leaving}</p></div>
                <div><p className="text-xs text-ink-soft">Back by</p><p className="font-semibold text-ink">{r.back}</p></div>
                <div><p className="text-xs text-ink-soft">Service fee</p><p className="tabular font-bold text-success">{inr(r.fee)}</p></div>
              </div>
              <div className="mt-3 flex justify-end">
                <Button size="sm" disabled={r.slots - r.used <= 0} onClick={() => setJoinRun(r)}>Add my list <ChevronRight className="h-4 w-4" /></Button>
              </div>
            </div>
          ))}
          <div className="card p-4 sm:p-5">
            <p className="mb-3 text-sm font-bold text-ink">Order tracking</p>
            <StatusFlow />
            <p className="mt-3 text-xs text-ink-soft">Handover confirmed with a one-time OTP. Runner uploads the bill photo before handover.</p>
          </div>
        </div>
      )}

      {/* Create trip */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create market trip" size="md"
        footer={<><Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button><Button onClick={() => { toast('Trip published — neighbours can now join', { type: 'success' }); setCreateOpen(false) }}>Publish trip</Button></>}>
        <div className="grid gap-4">
          <Field label="Market destination"><Input placeholder="e.g. Mandai Market" /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Leaving at"><Input placeholder="5:00 PM" /></Field>
            <Field label="Back by"><Input placeholder="6:30 PM" /></Field>
            <Field label="Max shopping lists"><Input inputMode="numeric" placeholder="4" /></Field>
            <Field label="Service fee (₹)"><Input inputMode="numeric" placeholder="50" /></Field>
          </div>
          <Field label="Notes"><Textarea rows={2} placeholder="Any preferences or limits…" /></Field>
        </div>
      </Modal>

      {/* Join run + shopping list */}
      <Modal open={!!joinRun} onClose={() => setJoinRun(null)} title="Create your shopping list" subtitle={joinRun ? `${joinRun.runner} • ${joinRun.destination}` : ''} size="md"
        footer={<><Button variant="outline" onClick={() => setJoinRun(null)}>Cancel</Button><Button onClick={() => { toast('List sent to runner for approval', { type: 'success' }); setJoinRun(null) }}>Send list</Button></>}>
        <div className="grid gap-3">
          {items.map((it, i) => (
            <div key={i} className="flex items-end gap-2">
              <Field label={i === 0 ? 'Item' : ''}><Input placeholder="Tomatoes" value={it.name} onChange={(e) => setItem(i, 'name', e.target.value)} /></Field>
              <div className="w-20"><Field label={i === 0 ? 'Qty' : ''}><Input placeholder="1 kg" value={it.qty} onChange={(e) => setItem(i, 'qty', e.target.value)} /></Field></div>
              <div className="w-24"><Field label={i === 0 ? 'Brand' : ''}><Input placeholder="Any" value={it.brand} onChange={(e) => setItem(i, 'brand', e.target.value)} /></Field></div>
              {items.length > 1 && <button onClick={() => rmItem(i)} className="mb-2.5 rounded-lg p-2 text-danger hover:bg-danger/5"><Trash2 className="h-4 w-4" /></button>}
            </div>
          ))}
          <Button variant="soft" size="sm" onClick={addItem}><Plus className="h-4 w-4" /> Add item</Button>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Max budget (₹)"><Input inputMode="numeric" placeholder="500" /></Field>
            <Field label="Runner tip (₹)"><Input inputMode="numeric" placeholder="50" /></Field>
          </div>
          <Field label="Delivery instructions"><Textarea rows={2} placeholder="Flat 302, call on arrival…" /></Field>
        </div>
      </Modal>
    </div>
  )
}
