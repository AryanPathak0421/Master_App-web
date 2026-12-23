import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, CalendarCheck, Clock, Crown, MapPin, MessageCircle, Phone, Plus, ShoppingBag,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Badge, Rating } from '../../components/ui/Badge'
import { Field, Input, Select } from '../../components/ui/Form'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/ui/Toast'
import { businesses } from '../../mock/data'
import { inr } from '../../lib/cn'

const catalogServices = [
  { id: 'svc1', name: 'Express Service / Essentials Pack', price: 240, duration: '30 min' },
  { id: 'svc2', name: 'Standard Neighbourhood Package', price: 520, duration: '45 min' },
  { id: 'svc3', name: 'Complete Premium Bundle', price: 890, duration: '60 min' },
]

export default function BusinessDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { addToCart } = useApp()
  const [bookOpen, setBookOpen] = useState(false)

  const biz = businesses.find((b) => b.id === id) || businesses[0]

  return (
    <div className="mx-auto grid min-w-0 max-w-3xl grid-cols-1 gap-5">
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Badge tone={biz.open ? 'success' : 'neutral'} dot>{biz.open ? 'Open now' : 'Closed'}</Badge>
      </div>

      <div className="card overflow-hidden">
        <div className="relative h-52 bg-canvas sm:h-64">
          <img src={biz.image} alt={biz.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent" />
          {biz.plan !== 'Free' && (
            <Badge tone="warning" className="absolute left-4 top-4"><Crown className="h-3 w-3" /> {biz.plan} Partner</Badge>
          )}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold text-ink">{biz.name}</h1>
              <p className="text-sm font-medium text-ink-soft">{biz.category}</p>
            </div>
            <Rating value={biz.rating} count={biz.reviews} size="md" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-canvas p-4 text-sm sm:grid-cols-3">
            <div>
              <p className="flex items-center gap-1 text-xs text-ink-soft"><MapPin className="h-3.5 w-3.5 text-primary" /> Distance</p>
              <p className="font-bold text-ink">{biz.distance}</p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-xs text-ink-soft"><Clock className="h-3.5 w-3.5 text-primary" /> Timings</p>
              <p className="font-bold text-ink">9 AM – 9 PM</p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-xs text-ink-soft"><Phone className="h-3.5 w-3.5 text-primary" /> Contact</p>
              <p className="font-bold text-ink">+91 98xxx xxxxx</p>
            </div>
          </div>

          <div className="mt-5">
            <h3 className="mb-3 text-sm font-bold text-ink">Catalogue &amp; Services</h3>
            <div className="grid gap-2.5">
              {catalogServices.map((s) => (
                <div key={s.id} className="flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{s.name}</p>
                    <p className="text-xs text-ink-soft">{s.duration} • <span className="tabular font-bold text-ink">{inr(s.price)}</span></p>
                  </div>
                  <Button
                    size="sm"
                    variant="soft"
                    onClick={() => {
                      addToCart({ id: `${biz.id}-${s.id}`, name: s.name, seller: biz.name, price: s.price, image: biz.image, kind: 'service' })
                      toast(`Added ${s.name} to cart`, { type: 'success' })
                    }}
                  >
                    <Plus className="h-4 w-4" /> Add
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Button variant="outline" className="flex-1" onClick={() => toast('Calling business…', { type: 'info' })}><Phone className="h-4 w-4" /> Call</Button>
            <Button variant="outline" className="flex-1" as={Link} to="/app/chat"><MessageCircle className="h-4 w-4" /> Chat</Button>
            <Button className="flex-1" onClick={() => setBookOpen(true)}><CalendarCheck className="h-4 w-4" /> Book Slot</Button>
            <Button variant="secondary" as={Link} to="/app/cart"><ShoppingBag className="h-4 w-4" /> Cart</Button>
          </div>
        </div>
      </div>

      <Modal open={bookOpen} onClose={() => setBookOpen(false)} title={`Book at ${biz.name}`} size="sm"
        footer={<><Button variant="outline" onClick={() => setBookOpen(false)}>Cancel</Button><Button onClick={() => { toast('Appointment confirmed!', { type: 'success' }); setBookOpen(false) }}>Confirm Booking</Button></>}>
        <div className="grid gap-4">
          <Field label="Service"><Select>{catalogServices.map((s) => <option key={s.id}>{s.name} — {inr(s.price)}</option>)}</Select></Field>
          <Field label="Preferred Date"><Input type="date" /></Field>
          <Field label="Time Slot"><Select><option>10:00 AM</option><option>12:30 PM</option><option>4:00 PM</option><option>6:30 PM</option></Select></Field>
        </div>
      </Modal>
    </div>
  )
}
