import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingBag, Plus, MapPin, Heart, Share2, Flag, MessageCircle, SlidersHorizontal,
  AlertTriangle, Star,
} from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Drawer from '../../components/ui/Drawer'
import { Tabs } from '../../components/ui/Tabs'
import { Badge, VerifiedBadge } from '../../components/ui/Badge'
import { VisualBanner } from '../../components/ui/Banner'
import Avatar from '../../components/ui/Avatar'
import { SearchBar, EmptyState, Pagination } from '../../components/ui/Misc'
import { Field, Input, Textarea, Select, ChipSelect, ImageUpload, Toggle } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { useApp } from '../../context/AppContext'
import { marketplaceListings, marketplaceCategories } from '../../mock/data'
import { cn, inr, timeAgo } from '../../lib/cn'

function ListingCard({ m, onOpen }) {
  const { isSaved, toggleSaved } = useApp()
  const saved = isSaved(m.id)
  return (
    <div className="card-interactive group relative overflow-hidden">
      <button onClick={() => onOpen(m)} className="relative block h-40 w-full overflow-hidden bg-canvas">
        <img
          src={m.image}
          alt={m.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/35 via-transparent to-transparent" />
        {m.negotiable && <Badge tone="secondary" className="absolute left-2.5 top-2.5 shadow-sm">Negotiable</Badge>}
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); toggleSaved(m.id) }}
        aria-label="Save item"
        className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 shadow-sm backdrop-blur-sm transition hover:scale-105"
      >
        <Heart className={cn('h-4 w-4', saved ? 'fill-danger text-danger' : 'text-ink-soft')} />
      </button>
      <button onClick={() => onOpen(m)} className="block w-full p-3.5 text-left">
        <p className="tabular text-lg font-extrabold text-ink">{inr(m.price)}</p>
        <h3 className="mt-0.5 text-sm font-semibold text-ink line-clamp-1">{m.title}</h3>
        <div className="mt-2 flex items-center gap-2 text-xs text-ink-soft">
          <Badge tone="neutral">{m.condition}</Badge>
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3 text-primary" /> {m.distance}</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2.5">
          <span className="flex items-center gap-1 truncate text-xs font-medium text-ink-soft">
            {m.seller} {m.verified && <VerifiedBadge className="h-3.5 w-3.5 shrink-0" />}
          </span>
          <span className="shrink-0 text-xs text-ink-soft">{timeAgo(m.time)}</span>
        </div>
      </button>
    </div>
  )
}

function Filters({ cond, setCond, price, setPrice }) {
  return (
    <div className="grid gap-5">
      <Field label={`Price up to ${inr(price)}`}>
        <input type="range" min="500" max="40000" step="500" value={price} onChange={(e) => setPrice(+e.target.value)} className="w-full accent-primary" />
      </Field>
      <Field label="Condition"><ChipSelect options={['New', 'Like New', 'Used']} value={cond} onChange={setCond} multiple /></Field>
      <Field label="Distance"><Select defaultValue="5"><option value="1">Within 1 km</option><option value="5">Within 5 km</option><option value="10">Within 10 km</option></Select></Field>
      <Field label="Sort by"><Select><option>Recently added</option><option>Price: low to high</option><option>Price: high to low</option><option>Nearest first</option></Select></Field>
    </div>
  )
}

function DetailModal({ m, open, onClose }) {
  const toast = useToast()
  const [offerOpen, setOfferOpen] = useState(false)
  if (!m) return null
  return (
    <>
      <Modal open={open} onClose={onClose} size="lg" title={m.title}
        footer={<div className="flex w-full gap-2">
          <Button variant="outline" className="flex-1" onClick={() => setOfferOpen(true)}>Make an offer</Button>
          <Button className="flex-1" onClick={() => { toast('Chat opened with seller', { type: 'success' }); onClose() }}><MessageCircle className="h-4 w-4" /> Chat</Button>
        </div>}>
        <div className="grid gap-4">
          <div className="overflow-hidden rounded-xl border border-line">
            <img src={m.image} alt={m.title} className="h-60 w-full object-cover" />
          </div>
          <div className="flex items-center justify-between">
            <p className="tabular text-2xl font-extrabold text-ink">{inr(m.price)}</p>
            <div className="flex gap-1">
              <Button size="icon" variant="ghost"><Heart className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost"><Share2 className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost"><Flag className="h-4 w-4" /></Button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="neutral">{m.condition}</Badge>
            {m.negotiable && <Badge tone="secondary">Negotiable</Badge>}
            <Badge tone="neutral"><MapPin className="h-3 w-3" /> {m.distance}</Badge>
            <Badge tone="neutral">{m.category}</Badge>
          </div>
          <div><p className="mb-1 text-sm font-bold text-ink">Description</p><p className="text-sm text-ink-soft">{m.title} in {m.condition.toLowerCase()} condition. Reason for selling: upgrade. Pickup from approximate area shown. Serious buyers only please.</p></div>
          <div className="flex items-center gap-3 rounded-xl border border-line p-3">
            <Avatar name={m.seller} size="md" />
            <div className="flex-1">
              <p className="flex items-center gap-1 text-sm font-bold text-ink">{m.seller} {m.verified && <VerifiedBadge />}</p>
              <p className="flex items-center gap-1 text-xs text-ink-soft">
                Member since 2026 • <Star className="h-3 w-3 fill-warning text-warning" /> 4.7
              </p>
            </div>
            <Button size="sm" variant="outline" as={Link} to={`/app/marketplace/${m.id}`} onClick={onClose}>Full page</Button>
          </div>
        </div>
      </Modal>
      <Modal open={offerOpen} onClose={() => setOfferOpen(false)} title="Make an offer" size="sm"
        footer={<><Button variant="outline" onClick={() => setOfferOpen(false)}>Cancel</Button><Button onClick={() => { toast('Offer sent to seller', { type: 'success' }); setOfferOpen(false) }}>Send offer</Button></>}>
        <div className="grid gap-4">
          <Field label="Your offer"><Input inputMode="numeric" placeholder={`Listed: ${inr(m.price)}`} /></Field>
          <Field label="Message (optional)"><Textarea rows={2} placeholder="Is this still available?" /></Field>
        </div>
      </Modal>
    </>
  )
}

export default function Marketplace() {
  const toast = useToast()
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [cond, setCond] = useState([])
  const [price, setPrice] = useState(40000)
  const [active, setActive] = useState(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [page, setPage] = useState(1)

  let list = marketplaceListings
  if (cat !== 'All') list = list.filter((m) => m.category === cat)
  if (q) list = list.filter((m) => m.title.toLowerCase().includes(q.toLowerCase()))
  if (cond.length) list = list.filter((m) => cond.includes(m.condition))
  list = list.filter((m) => m.price <= price)

  return (
    <div className="grid gap-5">
      <PageHeader title="Buy & Sell" subtitle="Hyperlocal marketplace near you" icon={ShoppingBag}
        actions={<Button onClick={() => setCreateOpen(true)}><Plus className="h-4 w-4" /> Sell item</Button>} />

      <VisualBanner
        compact
        image="/images/banner-marketplace.jpg"
        eyebrow="Verified Neighbours"
        title="Declutter or discover pre-loved essentials"
        description="Inspect in person within walking distance. Chat securely without exposing your phone number."
        tone="primary"
      />

      <div className="flex gap-2">
        <SearchBar value={q} onChange={setQ} placeholder="Search products within your radius…" className="flex-1" />
        <Button variant="outline" className="lg:hidden" onClick={() => setFilterOpen(true)}><SlidersHorizontal className="h-4 w-4" /> Filters</Button>
      </div>

      <Tabs tabs={marketplaceCategories} value={cat} onChange={setCat} />

      <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="card sticky top-[84px] p-4"><h3 className="mb-4 text-sm font-bold text-ink">Filters</h3><Filters cond={cond} setCond={setCond} price={price} setPrice={setPrice} /></div>
        </aside>
        <div>
          {list.length ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((m) => <ListingCard key={m.id} m={m} onOpen={setActive} />)}
              </div>
              <Pagination page={page} pages={3} onChange={setPage} />
            </>
          ) : <EmptyState icon={ShoppingBag} title="No listings match" message="Adjust your filters or search." action={<Button variant="outline" onClick={() => { setCond([]); setPrice(40000); setQ('') }}>Clear filters</Button>} />}
        </div>
      </div>

      <Drawer open={filterOpen} onClose={() => setFilterOpen(false)} title="Filters" side="right">
        <Filters cond={cond} setCond={setCond} price={price} setPrice={setPrice} />
      </Drawer>

      <DetailModal m={active} open={!!active} onClose={() => setActive(null)} />

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Post a listing" subtitle="Reach buyers in your neighbourhood" size="lg"
        footer={<><Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button><Button onClick={() => { toast('Listing posted successfully', { type: 'success' }); setCreateOpen(false) }}>Post listing</Button></>}>
        <div className="grid gap-4">
          <Field label="Photos" hint="Up to 8 photos"><ImageUpload max={8} value={[]} onChange={() => {}} /></Field>
          <Field label="Title" required><Input placeholder="e.g. Study table with chair" /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category"><Select>{marketplaceCategories.slice(1).map((c) => <option key={c}>{c}</option>)}</Select></Field>
            <Field label="Condition"><Select>{['New', 'Like New', 'Used'].map((c) => <option key={c}>{c}</option>)}</Select></Field>
            <Field label="Price (₹)"><Input inputMode="numeric" placeholder="2500" /></Field>
            <Field label="Approximate location"><Input defaultValue="Koregaon Park" /></Field>
          </div>
          <Field label="Description"><Textarea rows={3} placeholder="Describe your item, reason for selling, etc." /></Field>
          <div className="rounded-xl bg-canvas p-3"><Toggle label="Price negotiable" checked onChange={() => {}} /></div>
          <div className="flex items-start gap-2 rounded-xl bg-danger/5 p-3 text-xs text-danger"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> Prohibited items (medicines, prescription drugs, weapons, etc.) are not allowed and will be removed.</div>
        </div>
      </Modal>
    </div>
  )
}
