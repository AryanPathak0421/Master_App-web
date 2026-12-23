import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  UtensilsCrossed, Plus, MapPin, Leaf, Drumstick, ChefHat, Minus,
  ShoppingBag, Star, Search, Heart, Clock, Sparkles, ChevronRight,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Segmented } from '../../components/ui/Tabs'
import { Badge, ChefBadge, Rating } from '../../components/ui/Badge'
import { VisualBanner } from '../../components/ui/Banner'
import Avatar from '../../components/ui/Avatar'
import { EmptyState, Stat } from '../../components/ui/Misc'
import { Field, Input, Textarea, Select, ImageUpload, Toggle } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { foodListings } from '../../mock/data'
import { cn, inr } from '../../lib/cn'

const dietIcon = {
  Veg: <Leaf className="h-3.5 w-3.5 text-success" />,
  'Non-veg': <Drumstick className="h-3.5 w-3.5 text-danger" />,
  Jain: <Leaf className="h-3.5 w-3.5 text-success" />,
}

const storyTabs = [
  { key: 'All', label: 'All', img: '/images/banner-food.jpg' },
  { key: 'Free', label: 'Free Meals', img: '/images/food-rajma.jpg' },
  { key: 'Veg', label: 'Pure Veg', img: '/images/food-dosa.jpg' },
  { key: 'Non-veg', label: 'Biryani & Grill', img: '/images/food-biryani.jpg' },
  { key: 'Jain', label: 'Sweets & Jain', img: '/images/food-ladoo.jpg' },
  { key: 'Paid', label: 'Chef Specials', img: '/images/banner-food.jpg' },
]

function FoodCard({ f, onOpen, onQuickOrder }) {
  const [fav, setFav] = useState(false)
  return (
    <div className="card-interactive group overflow-hidden">
      <div className="relative h-44 overflow-hidden bg-canvas">
        <button onClick={() => onOpen(f)} className="block h-full w-full">
          <img
            src={f.image}
            alt={f.dish}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-dark/25" />
        </button>

        {/* Top-left floating dark dish pill */}
        <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-dark/75 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
          {f.dish} • {f.free ? 'Free' : inr(f.price)}
        </span>

        {/* Top-right circular favorite button */}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setFav((v) => !v) }}
          aria-label="Favorite dish"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/95 shadow-sm transition hover:scale-105"
        >
          <Heart className={cn('h-4 w-4', fav ? 'fill-danger text-danger' : 'text-ink-soft')} />
        </button>

        <div className="pointer-events-none absolute bottom-3 left-3">
          <ChefBadge level={f.level} className="shadow-sm" />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <button onClick={() => onOpen(f)} className="min-w-0 text-left">
            <h3 className="truncate text-base font-extrabold text-ink">{f.chef}</h3>
            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-ink-soft">
              <span className="flex items-center gap-1 text-secondary-600 font-semibold">
                <Clock className="h-3.5 w-3.5" /> Ready {f.readyBy}
              </span>
              <span>•</span>
              <span>{f.plates} plates left</span>
            </p>
          </button>

          {/* Green rating pill */}
          <span className="tabular inline-flex shrink-0 items-center gap-1 rounded-lg bg-success px-2 py-1 text-xs font-extrabold text-white">
            <Star className="h-3 w-3 fill-white" /> {f.rating.toFixed(1)}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between text-xs text-ink-soft">
          <span className="flex items-center gap-1 font-semibold">
            <MapPin className="h-3.5 w-3.5 text-secondary-600" /> {f.distance} away
          </span>
          <span className="flex items-center gap-1 font-semibold text-success">
            {dietIcon[f.diet]} {f.diet}
          </span>
        </div>

        {/* Bottom Highlight Strip ("Must Try • + Add") */}
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-secondary/20 bg-secondary/[0.06] px-3 py-2">
          <button onClick={() => onOpen(f)} className="flex min-w-0 items-center gap-1.5 text-left text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-secondary-600" />
            <span className="font-bold text-secondary-600">Must Try</span>
            <span className="truncate text-ink-soft">• {f.dish}</span>
          </button>
          <button
            type="button"
            onClick={() => onQuickOrder(f)}
            className="shrink-0 rounded-lg border border-secondary/30 bg-surface px-2.5 py-1 text-xs font-bold text-secondary-600 shadow-sm transition hover:bg-secondary hover:text-white"
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  )
}

function DetailModal({ f, open, onClose }) {
  const toast = useToast()
  const { addToCart } = useApp()
  const [qty, setQty] = useState(1)
  if (!f) return null
  return (
    <Modal open={open} onClose={onClose} size="lg" title={f.dish} subtitle={`Prepared by ${f.chef}`}
      footer={<div className="flex w-full items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-line p-1">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-canvas"><Minus className="h-4 w-4" /></button>
          <span className="tabular w-6 text-center font-bold">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(f.plates, q + 1))} className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-canvas"><Plus className="h-4 w-4" /></button>
        </div>
        <div className="flex items-center gap-2">
          <Button as={Link} to={`/app/food/${f.id}`} variant="outline" onClick={onClose}>Full details</Button>
          <Button onClick={() => {
            addToCart({ id: f.id, name: f.dish, seller: f.chef, price: f.price, image: f.image, kind: 'food' }, qty)
            toast(`Added ${qty} × ${f.dish} to cart`, { type: 'success' })
            onClose()
          }}>
            <ShoppingBag className="h-4 w-4" /> {f.free ? 'Claim' : `Add • ${inr(f.price * qty)}`}
          </Button>
        </div>
      </div>}>
      <div className="grid gap-4">
        <div className="overflow-hidden rounded-xl border border-line">
          <img src={f.image} alt={f.dish} className="h-56 w-full object-cover" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">{dietIcon[f.diet]} {f.diet}</Badge>
          <ChefBadge level={f.level} />
          <Rating value={f.rating} count={f.reviews} />
        </div>
        <div className="grid grid-cols-3 gap-3 rounded-xl bg-canvas p-3 text-center text-sm">
          <div><p className="text-xs text-ink-soft">Ready by</p><p className="font-bold text-ink">{f.readyBy}</p></div>
          <div><p className="text-xs text-ink-soft">Pickup</p><p className="font-bold text-ink">{f.distance}</p></div>
          <div><p className="text-xs text-ink-soft">Expires</p><p className="font-bold text-danger">{f.expiry}</p></div>
        </div>
        <div><p className="mb-1 text-sm font-bold text-ink">Description</p><p className="text-sm text-ink-soft">Freshly prepared homemade {f.dish.toLowerCase()} made with care. Hygienically cooked and packed. Prep time: {f.prepTime}.</p></div>
        <div><p className="mb-1 text-sm font-bold text-ink">Allergens</p><p className="text-sm text-ink-soft">May contain dairy, gluten. Please confirm with the chef for specific dietary needs.</p></div>
        <div className="flex items-center gap-3 rounded-xl border border-line p-3">
          <Avatar name={f.chef} size="md" />
          <div className="flex-1"><p className="text-sm font-bold text-ink">{f.chef}</p><p className="text-xs text-ink-soft">{f.reviews} reviews • FSSAI acknowledged</p></div>
          <Button size="sm" variant="outline">View profile</Button>
        </div>
      </div>
    </Modal>
  )
}

function ChefDashboard() {
  const toast = useToast()
  const [createOpen, setCreateOpen] = useState(false)
  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Active listings" value="4" tone="primary" icon={UtensilsCrossed} />
        <Stat label="Orders today" value="12" delta="+18%" tone="secondary" icon={ShoppingBag} />
        <Stat label="This month" value={inr(4820)} delta="+12%" tone="success" icon={ChefHat} />
        <Stat label="Chef rating" value="4.9" tone="warning" icon={Star} />
      </div>
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-ink">Your food listings</h3>
        <Button size="sm" onClick={() => setCreateOpen(true)}><Plus className="h-4 w-4" /> New listing</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {foodListings.slice(0, 3).map((f) => (
          <div key={f.id} className="card overflow-hidden">
            <img src={f.image} alt={f.dish} className="h-32 w-full object-cover" />
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="truncate font-bold text-ink">{f.dish}</h4>
                <Badge tone={f.plates > 5 ? 'success' : 'warning'}>{f.plates} left</Badge>
              </div>
              <p className="mt-1 text-sm text-ink-soft">{inr(f.price)}/plate • Ready {f.readyBy}</p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => toast('Order accepted', { type: 'success' })}>Accept orders</Button>
                <Button size="sm" variant="ghost" onClick={() => toast('Listing paused', { type: 'info' })}>Pause</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create food listing" subtitle="List homemade or surplus food" size="lg"
        footer={<><Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button><Button onClick={() => { toast('Food listing published', { type: 'success' }); setCreateOpen(false) }}>Publish listing</Button></>}>
        <div className="grid gap-4">
          <Field label="Photos"><ImageUpload max={4} value={[]} onChange={() => {}} /></Field>
          <Field label="Dish name" required><Input placeholder="e.g. Homemade Rajma Chawal" /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Food type"><Select>{['Veg', 'Non-veg', 'Jain'].map((d) => <option key={d}>{d}</option>)}</Select></Field>
            <Field label="Free or paid"><Select>{['Paid', 'Free surplus'].map((d) => <option key={d}>{d}</option>)}</Select></Field>
            <Field label="Price per plate (₹)"><Input inputMode="numeric" placeholder="80" /></Field>
            <Field label="Available plates"><Input inputMode="numeric" placeholder="12" /></Field>
            <Field label="Prep time"><Input placeholder="30 min" /></Field>
            <Field label="Ready by"><Input placeholder="6:30 PM" /></Field>
            <Field label="Pickup window"><Input placeholder="6:30 – 8:30 PM" /></Field>
            <Field label="Expiry time"><Input placeholder="9:00 PM" /></Field>
          </div>
          <Field label="Ingredients & allergens"><Textarea rows={2} placeholder="List key ingredients and allergens…" /></Field>
          <div className="rounded-xl bg-canvas p-3"><Toggle label="Food safety acknowledgement" description="I confirm this food is prepared hygienically" checked onChange={() => {}} /></div>
        </div>
      </Modal>
    </div>
  )
}

export default function Food() {
  const toast = useToast()
  const { addToCart } = useApp()
  const [mode, setMode] = useState('browse')
  const [tab, setTab] = useState('All')
  const [vegOnly, setVegOnly] = useState(false)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(null)

  let list = foodListings
  if (vegOnly) list = list.filter((f) => f.diet === 'Veg' || f.diet === 'Jain')
  if (tab === 'Free') list = list.filter((f) => f.free)
  else if (tab === 'Paid') list = list.filter((f) => !f.free)
  else if (['Veg', 'Non-veg', 'Jain'].includes(tab)) list = list.filter((f) => f.diet === tab)
  if (q) list = list.filter((f) => f.dish.toLowerCase().includes(q.toLowerCase()) || f.chef.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="grid min-w-0 w-full grid-cols-1 gap-5">
      {/* Curved Dark Search + Story Category Header (inspired by reference food UI) */}
      <div className="overflow-hidden rounded-3xl bg-gradient-to-b from-[#16362B] to-[#112A22] p-4 text-white shadow-pop sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src="/media/chef-steam.gif" alt="" className="h-10 w-10 rounded-xl bg-white/10 p-1" />
            <div>
              <h1 className="text-xl font-extrabold text-white sm:text-2xl">Yummy Tummy</h1>
              <p className="text-xs text-white/75">Homemade &amp; surplus meals from neighbours</p>
            </div>
          </div>
          <Segmented
            className="border-white/20 bg-surface/95 shadow-sm"
            options={[{ value: 'browse', label: 'Browse' }, { value: 'chef', label: 'Chef mode' }]}
            value={mode}
            onChange={setMode}
          />
        </div>

        {mode === 'browse' && (
          <>
            {/* Search Pill + Veg Toggle */}
            <div className="flex items-center gap-2.5">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search for 'Rajma', 'Biryani', 'Dosa'…"
                  className="h-11 w-full rounded-full bg-surface pl-10 pr-4 text-sm text-ink outline-none placeholder:text-ink-soft/70"
                />
              </div>
              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                className={cn(
                  'flex h-11 shrink-0 items-center gap-2 rounded-2xl border px-3 text-xs font-extrabold transition',
                  vegOnly ? 'border-success bg-success text-white' : 'border-white/20 bg-surface text-ink',
                )}
              >
                <span className={cn('h-2 w-2 rounded-full', vegOnly ? 'bg-white' : 'bg-success')} />
                VEG
              </button>
            </div>

            {/* Circular Category Ring Tabs */}
            <div className="mt-4 flex gap-4 overflow-x-auto no-scrollbar pb-1">
              {storyTabs.map((t) => {
                const isActive = tab === t.key
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTab(t.key)}
                    className="group flex shrink-0 flex-col items-center gap-1.5"
                  >
                    <div
                      className={cn(
                        'h-14 w-14 overflow-hidden rounded-full p-0.5 transition group-hover:scale-105',
                        isActive ? 'ring-2 ring-secondary bg-white/10' : 'ring-1 ring-white/20',
                      )}
                    >
                      <img src={t.img} alt={t.label} className="h-full w-full rounded-full object-cover" />
                    </div>
                    <span className={cn('text-[11px] font-bold', isActive ? 'text-secondary-300' : 'text-white/80')}>
                      {t.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </>
        )}
      </div>

      {mode === 'chef' ? <ChefDashboard /> : (
        <>
          <VisualBanner
            compact
            image="/images/banner-food.jpg"
            gif="/media/chef-steam.gif"
            eyebrow="Zero-Waste & Fresh"
            title="Freshly cooked in verified home kitchens"
            description="Support neighbourhood home chefs or claim free surplus meals prepared today."
            tone="secondary"
          />

          {/* Quick Horizontal Cravings Strip */}
          <div className="grid min-w-0 w-full grid-cols-1 gap-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-wide text-ink">Ready Right Now</h2>
              <span className="flex items-center gap-0.5 text-xs font-bold text-secondary-600">
                {list.length} dishes <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {foodListings.slice(0, 4).map((f) => (
                <div key={`strip-${f.id}`} className="card-interactive flex w-64 shrink-0 items-center gap-3 p-2.5">
                  <img src={f.image} alt={f.dish} className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-ink">{f.dish}</p>
                    <p className="truncate text-xs text-ink-soft">{f.chef}</p>
                    <p className="tabular mt-1 text-sm font-extrabold text-secondary-600">{f.free ? 'Free' : inr(f.price)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({ id: f.id, name: f.dish, seller: f.chef, price: f.price, image: f.image, kind: 'food' })
                      toast(`Added ${f.dish} to cart`, { type: 'success' })
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-white shadow-sm hover:bg-secondary-600"
                    aria-label="Quick add"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {list.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((f) => (
                <FoodCard
                  key={f.id}
                  f={f}
                  onOpen={(x) => setActive(x)}
                  onQuickOrder={(x) => {
                    addToCart({ id: x.id, name: x.dish, seller: x.chef, price: x.price, image: x.image, kind: 'food' })
                    toast(`Added ${x.dish} to cart`, { type: 'success' })
                  }}
                />
              ))}
            </div>
          ) : (
            <EmptyState icon={UtensilsCrossed} title="No dishes found" message="Try a different filter or search term." />
          )}
        </>
      )}

      <DetailModal f={active} open={!!active} onClose={() => setActive(null)} />
    </div>
  )
}
