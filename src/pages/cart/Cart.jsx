import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShoppingBag, ArrowLeft, Plus, Minus, Trash2, MapPin, Tag, ShieldCheck,
  Smartphone, CreditCard, Wallet, Banknote, ChevronRight, Sparkles, UtensilsCrossed,
} from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Segmented } from '../../components/ui/Tabs'
import { EmptyState } from '../../components/ui/Misc'
import { Field, Input, Textarea } from '../../components/ui/Form'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/ui/Toast'
import { foodListings } from '../../mock/data'
import { cn, inr } from '../../lib/cn'

const paymentMethods = [
  { id: 'UPI', label: 'UPI', sub: 'GPay, PhonePe, Paytm', icon: Smartphone },
  { id: 'Wallet', label: 'Appzeto Wallet', sub: 'Balance: ₹1,850', icon: Wallet },
  { id: 'Card', label: 'Card', sub: 'Credit / Debit', icon: CreditCard },
  { id: 'Cash', label: 'Pay on Handover', sub: 'Cash or QR at pickup', icon: Banknote },
]

export default function Cart() {
  const {
    cart, addToCart, updateCartQty, removeFromCart, clearCart,
    cartSubtotal, neighbourhood, placeOrder,
  } = useApp()
  const toast = useToast()
  const navigate = useNavigate()

  const [mode, setMode] = useState('Pickup')
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [payment, setPayment] = useState('UPI')
  const [note, setNote] = useState('')

  const deliveryFee = mode === 'Delivery' ? 20 : 0
  const platformFee = cart.length ? 8 : 0
  const discount =
    appliedCoupon === 'LOCAL20' ? Math.min(40, Math.round(cartSubtotal * 0.2))
      : appliedCoupon === 'FREESHIP' ? deliveryFee
        : 0
  const total = Math.max(0, cartSubtotal + deliveryFee + platformFee - discount)

  const applyCoupon = (code) => {
    const clean = (code || coupon).trim().toUpperCase()
    if (!clean) return
    if (clean === 'LOCAL20' || clean === 'FREESHIP') {
      setAppliedCoupon(clean)
      setCoupon(clean)
      toast(`Coupon ${clean} applied`, { type: 'success' })
    } else {
      toast('Invalid coupon — try LOCAL20 or FREESHIP', { type: 'warning' })
    }
  }

  const handleCheckout = () => {
    const order = placeOrder({ mode, payment, discount, fee: deliveryFee + platformFee })
    toast(`Order ${order.id} confirmed!`, { type: 'success' })
    navigate(`/app/orders/${order.id}`)
  }

  const suggestions = foodListings.filter((f) => !cart.some((c) => c.id === f.id)).slice(0, 4)

  return (
    <div className="grid min-w-0 w-full grid-cols-1 gap-5">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <span className="text-xs font-semibold text-ink-soft">Home / Cart &amp; Checkout</span>
      </div>

      <PageHeader
        title="Your Cart"
        subtitle={cart.length ? `${cart.length} item(s) ready from ${neighbourhood.name}` : 'Add homemade dishes or local items'}
        icon={ShoppingBag}
        tone="secondary"
        actions={
          cart.length > 0 && (
            <Button variant="outline" size="sm" onClick={clearCart}>
              <Trash2 className="h-4 w-4" /> Clear cart
            </Button>
          )
        }
      />

      {!cart.length ? (
        <div className="grid min-w-0 grid-cols-1 gap-5">
          <EmptyState
            icon={ShoppingBag}
            title="Your cart is empty"
            message="Explore fresh homemade dishes from Yummy Tummy or local deals from neighbours nearby."
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Button as={Link} to="/app/food"><UtensilsCrossed className="h-4 w-4" /> Browse Yummy Tummy</Button>
                <Button as={Link} to="/app/marketplace" variant="outline">Browse Buy &amp; Sell</Button>
              </div>
            }
          />

          <section className="card p-4 sm:p-5">
            <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-ink">Quick Add Nearby</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {foodListings.slice(0, 4).map((f) => (
                <div key={f.id} className="flex items-center gap-3 rounded-xl border border-line p-2.5">
                  <img src={f.image} alt={f.dish} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-ink">{f.dish}</p>
                    <p className="truncate text-xs text-ink-soft">{f.chef} • {f.distance}</p>
                    <p className="tabular text-sm font-extrabold text-secondary-600">{f.free ? 'Free' : inr(f.price)}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="soft"
                    onClick={() => {
                      addToCart({ id: f.id, name: f.dish, seller: f.chef, price: f.price, image: f.image, kind: 'food' })
                      toast(`Added ${f.dish} to cart`, { type: 'success' })
                    }}
                  >
                    <Plus className="h-4 w-4" /> Add
                  </Button>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <div className="grid min-w-0 grid-cols-1 gap-4">
            {/* Handover mode */}
            <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{mode === 'Pickup' ? 'Self Pickup' : 'Neighbour Delivery'}</p>
                  <p className="text-xs text-ink-soft">
                    {mode === 'Pickup' ? `Collect from ${neighbourhood.name} (no delivery fee)` : `Delivered in ${neighbourhood.name} within 30 mins`}
                  </p>
                </div>
              </div>
              <Segmented options={['Pickup', 'Delivery']} value={mode} onChange={setMode} />
            </div>

            {/* Items list */}
            <div className="card divide-y divide-line overflow-hidden">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-4">
                  <img src={item.image} alt={item.name} className="h-16 w-16 shrink-0 rounded-xl border border-line object-cover" />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-ink">{item.name}</h3>
                    <p className="truncate text-xs text-ink-soft">{item.seller}</p>
                    <p className="tabular mt-1 text-sm font-extrabold text-ink">
                      {item.price === 0 ? 'Free' : inr(item.price * item.qty)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-xl border border-line bg-canvas p-1">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.id, -1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-ink hover:bg-primary/10 hover:text-primary"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="tabular w-6 text-center text-xs font-bold text-ink">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.id, 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-ink hover:bg-primary/10 hover:text-primary"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="rounded-lg p-1.5 text-ink-soft hover:bg-danger/10 hover:text-danger"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Pair with your order */}
            {suggestions.length > 0 && (
              <section className="card p-4">
                <h3 className="mb-3 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-ink">
                  <Sparkles className="h-3.5 w-3.5 text-secondary-600" /> Pair with your order
                </h3>
                <div className="flex min-w-0 w-full gap-3 overflow-x-auto no-scrollbar pb-1">
                  {suggestions.map((s) => (
                    <div key={s.id} className="flex w-52 shrink-0 items-center gap-2.5 rounded-xl border border-line bg-canvas/60 p-2">
                      <img src={s.image} alt={s.dish} className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-ink">{s.dish}</p>
                        <p className="tabular text-xs font-extrabold text-secondary-600">{s.free ? 'Free' : inr(s.price)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({ id: s.id, name: s.dish, seller: s.chef, price: s.price, image: s.image, kind: 'food' })
                          toast(`Added ${s.dish}`, { type: 'success' })
                        }}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Notes */}
            <div className="card p-4">
              <Field label="Cooking or handover instructions">
                <Textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Less spicy, pack chutney separately, call at gate…"
                />
              </Field>
            </div>
          </div>

          {/* Right Checkout Column */}
          <div className="grid min-w-0 grid-cols-1 content-start gap-4">
            {/* Coupons */}
            <div className="card p-4">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                <Tag className="h-4 w-4 text-primary" /> Offers &amp; Coupons
              </h3>
              <div className="flex gap-2">
                <Input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter code (LOCAL20)"
                  className="h-10 uppercase"
                />
                <Button size="sm" variant="outline" onClick={() => applyCoupon()}>Apply</Button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {['LOCAL20', 'FREESHIP'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => applyCoupon(c)}
                    className={cn(
                      'rounded-lg border px-2.5 py-1 text-[11px] font-bold transition',
                      appliedCoupon === c ? 'border-success bg-success/10 text-success' : 'border-dashed border-primary/40 bg-primary/5 text-primary',
                    )}
                  >
                    {c} {appliedCoupon === c ? 'Applied' : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div className="card p-4">
              <h3 className="mb-3 text-sm font-bold text-ink">Payment method</h3>
              <div className="grid gap-2">
                {paymentMethods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPayment(m.id)}
                    className={cn(
                      'flex items-center gap-3 rounded-xl border p-2.5 text-left transition',
                      payment === m.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-line hover:bg-canvas',
                    )}
                  >
                    <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', payment === m.id ? 'bg-primary text-white' : 'bg-canvas text-ink-soft')}>
                      <m.icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-ink">{m.label}</p>
                      <p className="text-xs text-ink-soft">{m.sub}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Bill Summary */}
            <div className="card p-4">
              <h3 className="mb-3 text-sm font-bold text-ink">Bill summary</h3>
              <div className="grid gap-2 text-sm">
                <div className="flex justify-between text-ink-soft">
                  <span>Item total</span>
                  <span className="tabular font-semibold text-ink">{inr(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>{mode === 'Delivery' ? 'Neighbour delivery' : 'Pickup fee'}</span>
                  <span className="tabular font-semibold text-ink">{deliveryFee ? inr(deliveryFee) : 'Free'}</span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Platform safety fee</span>
                  <span className="tabular font-semibold text-ink">{inr(platformFee)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Coupon ({appliedCoupon})</span>
                    <span className="tabular font-bold">-{inr(discount)}</span>
                  </div>
                )}
                <div className="my-1 h-px bg-line" />
                <div className="flex justify-between text-base font-extrabold text-ink">
                  <span>To Pay</span>
                  <span className="tabular">{inr(total)}</span>
                </div>
              </div>
              <Button full size="lg" className="mt-4" onClick={handleCheckout}>
                Place Order • {inr(total)} <ChevronRight className="h-4 w-4" />
              </Button>
              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-ink-soft">
                <ShieldCheck className="h-3.5 w-3.5 text-success" /> OTP-verified safe handover
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
