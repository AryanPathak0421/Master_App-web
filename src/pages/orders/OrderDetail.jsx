import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, CheckCircle2, Clock, MapPin, MessageCircle, Phone, ShieldCheck, KeyRound, Receipt,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/ui/Toast'
import { cn, inr } from '../../lib/cn'

const steps = ['Order Placed', 'Preparing', 'Ready for Handover', 'Completed']

export default function OrderDetail() {
  const { id } = useParams()
  const { orders, neighbourhood } = useApp()
  const navigate = useNavigate()
  const toast = useToast()

  const order = orders.find((o) => o.id === id) || orders[0]

  return (
    <div className="mx-auto grid min-w-0 max-w-3xl grid-cols-1 gap-5">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => navigate('/app/activity')}>
          <ArrowLeft className="h-4 w-4" /> All Orders
        </Button>
        <span className="text-xs font-semibold text-ink-soft">Order #{order.id}</span>
      </div>

      {/* Live Status Hero Card */}
      <div className="card overflow-hidden">
        <div className="relative bg-gradient-to-br from-primary to-primary-800 p-5 text-white sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <Badge tone="secondary" className="mb-2 border-white/20 bg-white/15 text-white">
                <Clock className="h-3 w-3" /> {order.eta}
              </Badge>
              <h1 className="text-xl font-extrabold text-white sm:text-2xl">{order.title}</h1>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">
                {order.mode} • {neighbourhood.name} • Placed {order.placedAt}
              </p>
            </div>
            <img src="/media/courier-route.gif" alt="" className="hidden h-16 w-24 rounded-xl bg-white/10 p-1.5 sm:block" />
          </div>
        </div>

        {/* Step Tracker */}
        <div className="p-5">
          <div className="grid gap-3 sm:grid-cols-4">
            {steps.map((s, idx) => {
              const done = idx <= order.statusIndex
              return (
                <div key={s} className={cn('rounded-xl border p-3 transition', done ? 'border-primary/30 bg-primary/5' : 'border-line bg-canvas/50')}>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={cn('h-4 w-4 shrink-0', done ? 'text-primary' : 'text-ink-soft/40')} />
                    <span className={cn('text-xs font-bold', done ? 'text-ink' : 'text-ink-soft')}>{s}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Handover OTP */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-success/30 bg-success/[0.06] p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success text-white">
                <KeyRound className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">Handover Verification PIN</p>
                <p className="text-xs text-ink-soft">Share this 4-digit code only when receiving your order</p>
              </div>
            </div>
            <span className="tabular rounded-xl border border-success/30 bg-surface px-4 py-2 text-lg font-extrabold tracking-[0.25em] text-success">
              {order.otp}
            </span>
          </div>
        </div>
      </div>

      {/* Seller / Chef Card */}
      <div className="card flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <Avatar name={order.seller} size="md" />
          <div>
            <p className="font-bold text-ink">{order.seller}</p>
            <p className="flex items-center gap-1 text-xs text-ink-soft">
              <MapPin className="h-3.5 w-3.5 text-primary" /> {neighbourhood.name} • Masked contact
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => toast('Masked call initiated', { type: 'info' })}>
            <Phone className="h-4 w-4" /> Call
          </Button>
          <Button size="sm" as={Link} to="/app/chat">
            <MessageCircle className="h-4 w-4" /> Chat
          </Button>
        </div>
      </div>

      {/* Itemized Receipt */}
      <div className="card p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
            <Receipt className="h-4 w-4 text-primary" /> Order Summary
          </h3>
          <StatusBadge status="Processing" />
        </div>
        <div className="divide-y divide-line">
          {order.items.map((it) => (
            <div key={it.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span className="font-medium text-ink">{it.qty} × {it.name}</span>
              <span className="tabular font-bold text-ink">{inr(it.price * it.qty)}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 grid gap-1.5 border-t border-line pt-3 text-sm">
          <div className="flex justify-between text-ink-soft"><span>Subtotal</span><span className="tabular">{inr(order.subtotal)}</span></div>
          <div className="flex justify-between text-ink-soft"><span>Fees</span><span className="tabular">{inr(order.fee)}</span></div>
          {order.discount > 0 && <div className="flex justify-between text-success"><span>Discount</span><span className="tabular">-{inr(order.discount)}</span></div>}
          <div className="flex justify-between pt-1 text-base font-extrabold text-ink">
            <span>Total Paid ({order.payment})</span>
            <span className="tabular">{inr(order.total)}</span>
          </div>
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-soft">
          <ShieldCheck className="h-4 w-4 text-success" /> Payment protected until OTP handover is verified.
        </p>
      </div>
    </div>
  )
}
