import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, ChefHat, Clock, Leaf, Drumstick, MapPin, Minus, Plus, ShoppingBag,
  ShieldCheck, MessageCircle, Heart,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import { Badge, ChefBadge, Rating } from '../../components/ui/Badge'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/ui/Toast'
import { foodListings } from '../../mock/data'
import { cn, inr } from '../../lib/cn'

export default function FoodDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { addToCart, cartCount } = useApp()
  const [qty, setQty] = useState(1)
  const [liked, setLiked] = useState(false)

  const dish = foodListings.find((f) => f.id === id) || foodListings[0]

  const handleAdd = () => {
    addToCart({ id: dish.id, name: dish.dish, seller: dish.chef, price: dish.price, image: dish.image, kind: 'food' }, qty)
    toast(`Added ${qty} × ${dish.dish} to cart`, { type: 'success' })
  }

  return (
    <div className="mx-auto grid min-w-0 max-w-3xl grid-cols-1 gap-5">
      <div className="flex items-center justify-between gap-2">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        {cartCount > 0 && (
          <Button as={Link} to="/app/cart" size="sm" variant="secondary">
            <ShoppingBag className="h-4 w-4" /> View Cart ({cartCount})
          </Button>
        )}
      </div>

      <div className="card overflow-hidden">
        <div className="relative h-64 bg-canvas sm:h-80">
          <img src={dish.image} alt={dish.dish} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-surface/95 shadow-sm"
            aria-label="Favorite"
          >
            <Heart className={cn('h-5 w-5', liked ? 'fill-danger text-danger' : 'text-ink-soft')} />
          </button>
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <ChefBadge level={dish.level} />
            {dish.free && <Badge tone="success">FREE SURPLUS</Badge>}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold text-ink">{dish.dish}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                <ChefHat className="h-4 w-4 text-secondary-600" /> Prepared by <span className="font-bold text-ink">{dish.chef}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="tabular text-2xl font-extrabold text-ink">{dish.free ? 'Free' : inr(dish.price)}</p>
              <p className="text-xs text-ink-soft">per plate</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Badge tone="neutral">
              {dish.diet === 'Non-veg' ? <Drumstick className="h-3.5 w-3.5 text-danger" /> : <Leaf className="h-3.5 w-3.5 text-success" />}
              {dish.diet}
            </Badge>
            <Rating value={dish.rating} count={dish.reviews} />
            <Badge tone="neutral"><MapPin className="h-3.5 w-3.5 text-primary" /> {dish.distance} away</Badge>
            <Badge tone="warning"><Clock className="h-3.5 w-3.5" /> {dish.plates} plates left</Badge>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-canvas p-4 text-center text-sm">
            <div><p className="text-xs text-ink-soft">Ready by</p><p className="font-bold text-ink">{dish.readyBy}</p></div>
            <div><p className="text-xs text-ink-soft">Prep time</p><p className="font-bold text-ink">{dish.prepTime}</p></div>
            <div><p className="text-xs text-ink-soft">Expires</p><p className="font-bold text-danger">{dish.expiry}</p></div>
          </div>

          <div className="mt-5 grid gap-3 text-sm text-ink-soft">
            <div>
              <h3 className="font-bold text-ink">About this dish</h3>
              <p className="mt-1 leading-relaxed">Freshly cooked in a verified neighbourhood home kitchen using quality home-style spices and clean packaging.</p>
            </div>
            <div className="flex items-start gap-2 rounded-xl bg-success/5 p-3 text-xs font-medium text-success">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Hygiene &amp; food safety acknowledged by chef. Allergens: may contain dairy or gluten.
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line p-3.5">
            <div className="flex items-center gap-3">
              <Avatar name={dish.chef} size="md" />
              <div>
                <p className="text-sm font-bold text-ink">{dish.chef}</p>
                <p className="text-xs text-ink-soft">{dish.reviews} verified neighbour orders</p>
              </div>
            </div>
            <Button size="sm" variant="outline" as={Link} to="/app/chat">
              <MessageCircle className="h-4 w-4" /> Ask Chef
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <div className="flex items-center gap-2 rounded-xl border border-line p-1">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-canvas"><Minus className="h-4 w-4" /></button>
              <span className="tabular w-8 text-center font-bold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(dish.plates, q + 1))} className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-canvas"><Plus className="h-4 w-4" /></button>
            </div>
            <div className="flex flex-1 gap-2">
              <Button full variant="secondary" onClick={handleAdd}>
                <ShoppingBag className="h-4 w-4" /> Add to Cart • {dish.free ? 'Free' : inr(dish.price * qty)}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
