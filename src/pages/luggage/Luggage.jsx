import { useState } from 'react'
import { Luggage as LuggageIcon, Plane, Train, ChevronRight, Plus, AlertTriangle, CalendarDays, Weight, Star } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Segmented } from '../../components/ui/Tabs'
import { Badge, Rating, VerifiedBadge } from '../../components/ui/Badge'
import { VisualBanner } from '../../components/ui/Banner'
import Avatar from '../../components/ui/Avatar'
import { Field, Input, Textarea, Select, ImageUpload } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { luggageTrips, luggageStatus } from '../../mock/data'
import { cn, inr } from '../../lib/cn'

export default function Luggage() {
  const toast = useToast()
  const [mode, setMode] = useState('send')
  const [travelOpen, setTravelOpen] = useState(false)
  const [sendOpen, setSendOpen] = useState(false)
  const [book, setBook] = useState(null)

  return (
    <div className="grid gap-5">
      <PageHeader title="Share Luggage" subtitle="Trusted travel couriers between cities" gif="/media/courier-route.gif"
        actions={<Segmented options={[{ value: 'send', label: 'Send an item' }, { value: 'travel', label: "I'm travelling" }]} value={mode} onChange={setMode} />} />

      <VisualBanner
        compact
        image="/images/hero-neighbourhood.jpg"
        gif="/media/courier-route.gif"
        eyebrow="Intercity Courier"
        title={mode === 'send' ? 'Find a KYC-verified traveller for your parcel' : 'Earn by sharing spare luggage space'}
        description={mode === 'send' ? 'Match a route, negotiate securely, and track OTP-verified handover end to end.' : 'List your upcoming flight or train journey and carry safe neighbour parcels.'}
        ctaLabel={mode === 'send' ? 'Post an item' : 'Add trip'}
        onCtaClick={() => (mode === 'send' ? setSendOpen(true) : setTravelOpen(true))}
        tone="primary"
      />

      <h3 className="font-bold text-ink">Available trips</h3>
      <div className="grid gap-4">
        {luggageTrips.map((t) => (
          <div key={t.id} className="card-interactive p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar name={t.traveller} size="md" />
                <div>
                  <p className="flex items-center gap-1 font-bold text-ink">{t.traveller} {t.kyc && <VerifiedBadge />}</p>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                    <Rating value={t.rating} />
                    {t.kyc && <Badge tone="success">KYC verified</Badge>}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-xl border border-line bg-canvas px-2.5 py-1 text-xs font-bold text-ink">
                {t.mode === 'Flight' ? <Plane className="h-3.5 w-3.5 text-primary" /> : <Train className="h-3.5 w-3.5 text-primary" />} {t.mode}
              </div>
            </div>
            <div className="my-3.5 flex items-center gap-3 rounded-xl bg-canvas/70 px-3 py-2.5">
              <div className="text-center"><p className="font-bold text-ink">{t.from}</p></div>
              <div className="flex-1 border-t-2 border-dashed border-primary/30" />
              <ChevronRight className="h-5 w-5 text-primary" />
              <div className="flex-1 border-t-2 border-dashed border-primary/30" />
              <div className="text-center"><p className="font-bold text-ink">{t.to}</p></div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-1 text-ink-soft"><CalendarDays className="h-3.5 w-3.5 text-primary" /> {t.date}</span>
                <span className="flex items-center gap-1 text-ink-soft"><Weight className="h-3.5 w-3.5 text-primary" /> up to {t.capacity}</span>
                <span className="tabular font-extrabold text-ink">{inr(t.price)}</span>
              </div>
              <Button size="sm" onClick={() => setBook(t)}>Book <ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-4 sm:p-5">
        <p className="mb-3 text-sm font-bold text-ink">Journey tracking</p>
        <div className="flex flex-wrap items-center gap-1.5">
          {luggageStatus.map((s, i) => (
            <div key={s} className="flex items-center gap-1.5">
              <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-semibold', i <= 1 ? 'bg-primary text-white' : 'bg-canvas text-ink-soft')}>{s}</span>
              {i < luggageStatus.length - 1 && <ChevronRight className="h-3 w-3 text-ink-soft/40" />}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-soft">Pickup &amp; delivery confirmed with OTP. Payment released only after delivery confirmation.</p>
      </div>

      <div className="card border-danger/30 bg-danger/[0.04] p-4">
        <p className="flex items-center gap-2 text-sm font-bold text-danger"><AlertTriangle className="h-4 w-4" /> Prohibited items</p>
        <p className="mt-1 text-sm text-ink-soft">No medicines, cash, weapons, alcohol or illegal items. Packages are sealed and photographed before handover.</p>
      </div>

      {/* Traveller form */}
      <Modal open={travelOpen} onClose={() => setTravelOpen(false)} title="Add your trip" size="md"
        footer={<><Button variant="outline" onClick={() => setTravelOpen(false)}>Cancel</Button><Button onClick={() => { toast('Trip listed successfully', { type: 'success' }); setTravelOpen(false) }}>List trip</Button></>}>
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Origin city"><Input placeholder="Pune" /></Field>
            <Field label="Destination city"><Input placeholder="Delhi" /></Field>
            <Field label="Travel date"><Input type="date" /></Field>
            <Field label="Travel mode"><Select>{['Flight', 'Train', 'Bus', 'Car'].map((m) => <option key={m}>{m}</option>)}</Select></Field>
            <Field label="Spare capacity"><Input placeholder="5 kg" /></Field>
            <Field label="Price (per kg / flat)"><Input inputMode="numeric" placeholder="250" /></Field>
          </div>
          <Field label="Handover points"><Input placeholder="e.g. Airport, City centre" /></Field>
          <Field label="Accepted item categories"><Input placeholder="Documents, clothes, gifts" /></Field>
        </div>
      </Modal>

      {/* Sender form */}
      <Modal open={sendOpen} onClose={() => setSendOpen(false)} title="Post an item to send" size="md"
        footer={<><Button variant="outline" onClick={() => setSendOpen(false)}>Cancel</Button><Button onClick={() => { toast('Item posted — matching travellers', { type: 'success' }); setSendOpen(false) }}>Post item</Button></>}>
        <div className="grid gap-4">
          <Field label="Photos"><ImageUpload max={3} value={[]} onChange={() => {}} /></Field>
          <Field label="Item description"><Input placeholder="e.g. Sealed documents folder" /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Weight"><Input placeholder="1 kg" /></Field>
            <Field label="Dimensions"><Input placeholder="30×20×5 cm" /></Field>
            <Field label="Pickup city"><Input placeholder="Pune" /></Field>
            <Field label="Destination city"><Input placeholder="Delhi" /></Field>
            <Field label="Declared value (₹)"><Input inputMode="numeric" placeholder="2000" /></Field>
            <Field label="Receiver contact"><Input placeholder="Name & phone" /></Field>
          </div>
        </div>
      </Modal>

      {/* Booking */}
      <Modal open={!!book} onClose={() => setBook(null)} title="Request booking" subtitle={book ? `${book.from} → ${book.to} • ${book.date}` : ''} size="sm"
        footer={<><Button variant="outline" onClick={() => setBook(null)}>Cancel</Button><Button onClick={() => { toast('Booking request sent to traveller', { type: 'success' }); setBook(null) }}>Request booking</Button></>}>
        {book && (
          <div className="grid gap-4">
            <div className="flex items-center gap-3 rounded-xl bg-canvas p-3">
              <Avatar name={book.traveller} size="sm" />
              <div>
                <p className="text-sm font-bold text-ink">{book.traveller}</p>
                <p className="flex items-center gap-1 text-xs text-success">
                  KYC verified • <Star className="h-3 w-3 fill-warning text-warning" /> {book.rating}
                </p>
              </div>
            </div>
            <Field label="Item weight"><Input placeholder="kg" /></Field>
            <Field label="Message"><Textarea rows={2} placeholder="Negotiate price or add details…" /></Field>
            <p className="text-xs text-ink-soft">Payment is held and released only after delivery OTP confirmation.</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
