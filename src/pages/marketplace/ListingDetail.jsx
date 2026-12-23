import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, Heart, MapPin, MessageCircle, Share2, ShieldCheck, ShoppingBag, Star,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import Modal from '../../components/ui/Modal'
import { Badge, VerifiedBadge } from '../../components/ui/Badge'
import { Field, Input, Textarea } from '../../components/ui/Form'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/ui/Toast'
import { marketplaceListings } from '../../mock/data'
import { cn, inr, timeAgo } from '../../lib/cn'

export default function ListingDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { isSaved, toggleSaved, addToCart } = useApp()
  const [offerOpen, setOfferOpen] = useState(false)

  const item = marketplaceListings.find((m) => m.id === id) || marketplaceListings[0]
  const saved = isSaved(item.id)

  const handleBuy = () => {
    addToCart({ id: item.id, name: item.title, seller: item.seller, price: item.price, image: item.image, kind: 'product' })
    toast(`Added ${item.title} to cart`, { type: 'success' })
    navigate('/app/cart')
  }

  return (
    <div className="mx-auto grid min-w-0 max-w-3xl grid-cols-1 gap-5">
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <div className="flex gap-1.5">
          <Button size="icon" variant="outline" onClick={() => toggleSaved(item.id)}>
            <Heart className={cn('h-4 w-4', saved && 'fill-danger text-danger')} />
          </Button>
          <Button size="icon" variant="outline" onClick={() => toast('Link copied', { type: 'info' })}>
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="relative h-64 bg-canvas sm:h-80">
          <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
          {item.negotiable && <Badge tone="secondary" className="absolute left-4 top-4">Negotiable</Badge>}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="tabular text-2xl font-extrabold text-ink sm:text-3xl">{inr(item.price)}</p>
              <h1 className="mt-1 text-xl font-bold text-ink">{item.title}</h1>
            </div>
            <Badge tone="neutral">{item.condition}</Badge>
          </div>

          <div className="mt-3 flex flex-wrap gap-2 text-xs text-ink-soft">
            <Badge tone="neutral">{item.category}</Badge>
            <Badge tone="neutral"><MapPin className="h-3 w-3 text-primary" /> {item.distance} away</Badge>
            <Badge tone="neutral">Posted {timeAgo(item.time)}</Badge>
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-bold text-ink">Description</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">
              {item.title} in {item.condition.toLowerCase()} condition. Well maintained and ready for inspection at an approximate meeting point in your neighbourhood.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-line p-3.5">
            <Avatar name={item.seller} size="md" />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-sm font-bold text-ink">
                {item.seller} {item.verified && <VerifiedBadge />}
              </p>
              <p className="flex items-center gap-1 text-xs text-ink-soft">
                Member since 2026 • <Star className="h-3 w-3 fill-warning text-warning" /> 4.7
              </p>
            </div>
            <Button size="sm" variant="outline" as={Link} to="/app/chat">
              <MessageCircle className="h-4 w-4" /> Chat
            </Button>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-primary/5 p-3 text-xs text-primary">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            Inspect the item in person before paying. Your phone number stays masked in chat.
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Button variant="outline" className="flex-1" onClick={() => setOfferOpen(true)}>Make an offer</Button>
            <Button className="flex-1" onClick={handleBuy}><ShoppingBag className="h-4 w-4" /> Buy Now</Button>
          </div>
        </div>
      </div>

      <Modal open={offerOpen} onClose={() => setOfferOpen(false)} title="Make an offer" size="sm"
        footer={<><Button variant="outline" onClick={() => setOfferOpen(false)}>Cancel</Button><Button onClick={() => { toast('Offer sent to seller', { type: 'success' }); setOfferOpen(false) }}>Send offer</Button></>}>
        <div className="grid gap-4">
          <Field label="Your offer (₹)"><Input inputMode="numeric" placeholder={`Listed: ${inr(item.price)}`} /></Field>
          <Field label="Message (optional)"><Textarea rows={2} placeholder="Is this still available?" /></Field>
        </div>
      </Modal>
    </div>
  )
}
