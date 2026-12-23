import { useEffect, useState } from 'react'
import { Link, useNavigate, useOutletContext } from 'react-router-dom'
import {
  Siren, UtensilsCrossed, ShoppingBag, ShoppingCart,
  ArrowRight, Radio, Search, Star, Plus, ChevronRight,
  Flame, Sparkles, Tag, ShieldCheck, X, ChefHat, Menu, Bell,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import PostComposer from '../components/cards/PostComposer'
import PostCard from '../components/cards/PostCard'
import { Tabs } from '../components/ui/Tabs'
import { BannerCarousel } from '../components/ui/Banner'
import { Badge } from '../components/ui/Badge'
import LocationSelector from '../components/navigation/LocationSelector'
import { ProfileMenu } from '../layouts/MemberLayout'
import { useToast } from '../components/ui/Toast'
import {
  communityPosts, communityCategories, foodListings, sosRequests, businesses,
} from '../mock/data'
import { cn, inr } from '../lib/cn'

const heroTiles = [
  { to: '/app/food', label: 'Food', sub: 'Home chefs', icon: UtensilsCrossed, img: '/images/food-rajma.jpg' },
  { to: '/app/sos', label: 'SOS Help', sub: 'Instant aid', icon: Siren, img: '/images/banner-safety.jpg' },
  { to: '/app/marketplace', label: 'Buy & Sell', sub: 'Local deals', icon: ShoppingBag, img: '/images/banner-marketplace.jpg' },
  { to: '/app/market-run', label: 'Market', sub: 'Daily needs', icon: ShoppingCart, img: '/images/biz-grocery.jpg' },
]

const storyCategories = [
  { label: 'All', to: null, img: '/images/hero-neighbourhood.jpg' },
  { label: 'Homemade', to: '/app/food', img: '/images/food-biryani.jpg' },
  { label: 'Buy & Sell', to: '/app/marketplace', img: '/images/item-phone.jpg' },
  { label: 'Parties', to: '/app/parties', img: '/images/banner-parties.jpg' },
  { label: 'Businesses', to: '/app/businesses', img: '/images/biz-grocery.jpg' },
  { label: 'Sweets', to: '/app/food', img: '/images/food-ladoo.jpg' },
  { label: 'Cycles', to: '/app/marketplace', img: '/images/item-cycle.jpg' },
  { label: 'Community', to: '/app/community', img: '/images/post-community.jpg' },
]

export default function Home() {
  const { user, neighbourhood, addToCart, cartCount } = useApp()
  const { openMenu, openNotif } = useOutletContext() || {}
  const toast = useToast()
  const navigate = useNavigate()
  const [tab, setTab] = useState('All')
  const [q, setQ] = useState('')
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [quickPill, setQuickPill] = useState('Trending')
  const [showSosFab, setShowSosFab] = useState(true)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  let posts = tab === 'All' ? communityPosts : communityPosts.filter((p) => p.category === tab)
  if (verifiedOnly) posts = posts.filter((p) => p.verified)
  if (q.trim()) {
    const term = q.toLowerCase()
    posts = posts.filter((p) => p.content.toLowerCase().includes(term) || p.author.toLowerCase().includes(term))
  }

  const bannerSlides = [
    {
      image: '/images/banner-food.jpg',
      gif: '/media/chef-steam.gif',
      eyebrow: 'Zero Platform Fee',
      title: 'Homemade Meals Starting at ₹40',
      description: 'Order fresh lunch & dinner from verified neighbourhood home kitchens within 1 km.',
      ctaLabel: 'Order Now',
      ctaTo: '/app/food',
      tone: 'secondary',
    },
    {
      image: '/images/post-community.jpg',
      gif: '/media/celebration-motion.gif',
      eyebrow: 'Community Drive',
      title: `Sunday Park Clean-up in ${neighbourhood.name}`,
      description: '34 neighbours already signed up for 8:00 AM this Sunday. Gloves and kits provided.',
      ctaLabel: 'RSVP Today',
      ctaTo: '/app/community',
      tone: 'primary',
    },
    {
      image: '/images/banner-parties.jpg',
      gif: '/media/courier-route.gif',
      eyebrow: 'Weekend Gatherings',
      title: 'Rooftop BBQ & Potluck Nights Nearby',
      description: 'Meet neighbours in verified home gatherings — exact address stays private until approved.',
      ctaLabel: 'Explore Parties',
      ctaTo: '/app/parties',
      tone: 'success',
    },
  ]

  return (
    <div className="grid min-w-0 w-full grid-cols-1 gap-5">
      {/* Sticky Mobile/Tablet Top Bar (transparent over hero at top, frosted dark glass when scrolled) */}
      <div
        className={cn(
          'fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 pb-2.5 pt-[max(0.75rem,env(safe-area-inset-top))] transition-all duration-200 sm:px-5 lg:hidden',
          scrolled ? 'border-b border-white/10 bg-dark/85 shadow-pop backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-dark/35 text-white backdrop-blur-md transition hover:bg-dark/55"
          >
            <Menu className="h-5 w-5" />
          </button>
          <LocationSelector hero />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            to="/app/cart"
            aria-label="Cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-dark/35 text-white backdrop-blur-md transition hover:bg-dark/55"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-white ring-2 ring-dark">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to="/app/create"
            aria-label="Create"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-dark/35 text-white backdrop-blur-md transition hover:bg-dark/55"
          >
            <Plus className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={openNotif}
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-dark/35 text-white backdrop-blur-md transition hover:bg-dark/55"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white ring-2 ring-dark">
              2
            </span>
          </button>
          <ProfileMenu hero />
        </div>
      </div>

      {/* Tall Immersive Hero Banner */}
      <section className="relative">
        <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-b-[28px] bg-dark text-white shadow-pop sm:min-h-[410px] lg:min-h-[320px] lg:rounded-3xl lg:border lg:border-primary/20">
          <img
            src="/images/hero-neighbourhood.jpg"
            alt={neighbourhood.name}
            className="absolute inset-0 h-full w-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/35 to-dark/95" />

          {/* Spacious Center Headline + Live Neighbourhood Status */}
          <div className="relative z-10 mt-auto px-4 pt-20 pb-7 sm:px-6 sm:pt-24 sm:pb-9 lg:pt-8">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary-300 backdrop-blur-md sm:text-[11px]">
                <Sparkles className="h-3 w-3 shrink-0" />
                <span className="truncate">{neighbourhood.name} Community</span>
              </span>

              <div className="flex shrink-0 items-center gap-2 rounded-2xl border border-white/20 bg-dark/45 px-2.5 py-1 backdrop-blur-md sm:px-3 sm:py-1.5">
                <img src="/media/radar-live.gif" alt="" className="h-6 w-6 rounded-lg sm:h-7 sm:w-7" />
                <div className="text-right">
                  <p className="flex items-center justify-end gap-1 text-[9px] font-bold uppercase tracking-wider text-[#86efac] sm:text-[10px]">
                    <Radio className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Live
                  </p>
                  <p className="tabular text-[11px] font-extrabold text-white sm:text-xs">{neighbourhood.active} online</p>
                </div>
              </div>
            </div>

            <div className="mt-2.5">
              <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
                Welcome back, {user.name.split(' ')[0]}
              </h1>
              <p className="mt-0.5 text-xs font-medium text-white/80 sm:text-sm">
                {neighbourhood.members.toLocaleString('en-IN')} neighbours connected within your radius
              </p>
            </div>

            {/* Frosted 4-Tile Super-App Dock inside Hero */}
            <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-2xl border border-white/15 bg-white/10 p-1.5 backdrop-blur-md sm:mt-5 sm:gap-3 sm:p-3">
              {heroTiles.map((t) => (
                <Link
                  key={t.to}
                  to={t.to}
                  className="group flex min-w-0 flex-col items-center rounded-xl bg-dark/40 px-1 py-2 text-center transition hover:bg-dark/65 sm:p-3"
                >
                  <div className="relative mb-1.5 h-9 w-9 overflow-hidden rounded-xl border border-white/20 shadow-sm sm:h-12 sm:w-12">
                    <img src={t.img} alt={t.label} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
                    <span className="absolute inset-0 flex items-center justify-center bg-dark/35 text-white">
                      <t.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                  </div>
                  <span className="w-full truncate text-[10px] font-bold leading-tight text-white sm:text-xs">{t.label}</span>
                  <span className="hidden text-[10px] text-white/70 sm:block">{t.sub}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Overlapping Pill Search Bar + Verified Filter Toggle */}
        <div className="relative z-20 -mt-5 mx-3 flex items-center gap-2 sm:mx-5">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft sm:left-4" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search dishes, items, services…"
              className="h-11 w-full rounded-full border border-line bg-surface pl-10 pr-3 text-xs text-ink shadow-pop outline-none transition placeholder:text-ink-soft/70 focus:border-primary focus:ring-4 focus:ring-primary/10 sm:h-12 sm:pl-11 sm:pr-4 sm:text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => setVerifiedOnly((v) => !v)}
            className={cn(
              'flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-bold shadow-pop transition sm:h-12 sm:gap-2 sm:px-4',
              verifiedOnly
                ? 'border-success bg-success text-white'
                : 'border-line bg-surface text-ink hover:border-primary/40',
            )}
          >
            <ShieldCheck className={cn('h-4 w-4', verifiedOnly ? 'text-white' : 'text-success')} />
            <span className="hidden sm:inline">Verified</span>
          </button>
        </div>
      </section>

      {/* Content body below hero (with horizontal padding on mobile/tablet) */}
      <div className="grid min-w-0 w-full grid-cols-1 gap-5 px-3 sm:px-5 lg:px-0">
        {/* Circular Story-Style Photo Categories */}
        <section className="flex min-w-0 w-full gap-3.5 overflow-x-auto no-scrollbar py-1 px-0.5">
          {storyCategories.map((c, idx) => (
            <button
              key={c.label}
              type="button"
              onClick={() => (c.to ? navigate(c.to) : setTab('All'))}
              className="group flex shrink-0 flex-col items-center gap-1.5"
            >
              <div
                className={cn(
                  'h-16 w-16 overflow-hidden rounded-full p-0.5 transition group-hover:scale-105',
                  idx === 0
                    ? 'ring-2 ring-secondary bg-surface'
                    : 'ring-1 ring-line bg-surface group-hover:ring-primary',
                )}
              >
                <img src={c.img} alt={c.label} className="h-full w-full rounded-full object-cover" />
              </div>
              <span className={cn('text-xs font-semibold', idx === 0 ? 'text-secondary-600 font-bold' : 'text-ink-soft group-hover:text-ink')}>
                {c.label}
              </span>
            </button>
          ))}
        </section>

        {/* Quick Discovery Pills */}
        <section className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'Trending', icon: Flame, tone: 'text-secondary-600 bg-secondary/10 border-secondary/25' },
            { id: 'Free Surplus', icon: Tag, tone: 'text-success bg-success/10 border-success/25' },
            { id: 'Urgent SOS', icon: Siren, tone: 'text-danger bg-danger/10 border-danger/25' },
            { id: 'Top Rated', icon: Sparkles, tone: 'text-primary bg-primary/10 border-primary/25' },
          ].map((p) => {
            const active = quickPill === p.id
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setQuickPill(p.id)
                  if (p.id === 'Free Surplus') navigate('/app/food')
                  if (p.id === 'Urgent SOS') navigate('/app/sos')
                }}
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition',
                  active ? p.tone : 'border-line bg-surface text-ink-soft hover:text-ink',
                )}
              >
                <p.icon className="h-3.5 w-3.5" /> {p.id}
              </button>
            )
          })}
        </section>

        {/* Rotating Promo Banner Carousel */}
        <BannerCarousel slides={bannerSlides} />

        {/* Horizontal Carousel 1: Yummy Tummy Near You */}
        <section className="grid min-w-0 w-full grid-cols-1 gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-white shadow-sm shadow-secondary/25">
                <UtensilsCrossed className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-ink">Yummy Tummy</h2>
                <p className="text-xs text-ink-soft">Fresh homemade dishes nearby</p>
              </div>
            </div>
            <Link to="/app/food" className="flex items-center gap-0.5 text-xs font-bold text-secondary-600 hover:underline">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex min-w-0 w-full gap-3 overflow-x-auto no-scrollbar pb-1">
            {foodListings.map((f) => (
              <div key={f.id} className="card-interactive group w-44 shrink-0 overflow-hidden sm:w-48">
                <div className="relative h-28 overflow-hidden bg-canvas">
                  <Link to={`/app/food/${f.id}`} className="block h-full w-full">
                    <img src={f.image} alt={f.dish} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </Link>
                  {f.free && <Badge tone="success" className="absolute left-2 top-2">FREE</Badge>}
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({ id: f.id, name: f.dish, seller: f.chef, price: f.price, image: f.image, kind: 'food' })
                      toast(`Added ${f.dish} to cart`, { type: 'success' })
                    }}
                    aria-label={`Add ${f.dish}`}
                    className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-white shadow-md transition hover:scale-105 hover:bg-secondary-600"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Link to={`/app/food/${f.id}`} className="block p-3">
                  <h3 className="truncate text-sm font-bold text-ink">{f.dish}</h3>
                  <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-ink-soft">
                    <ChefHat className="h-3 w-3 text-secondary-600" /> {f.chef}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="tabular text-sm font-extrabold text-secondary-600">
                      {f.free ? 'Free' : inr(f.price)}
                    </span>
                    <span className="text-[11px] text-ink-soft">{f.distance}</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Horizontal Carousel 2: Local Businesses Near You */}
        <section className="grid min-w-0 w-full grid-cols-1 gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-ink">Local Businesses Near You</h2>
            <Link to="/app/businesses" className="flex items-center gap-0.5 text-xs font-bold text-secondary-600 hover:underline">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex min-w-0 w-full gap-3 overflow-x-auto no-scrollbar pb-1">
            {businesses.slice(0, 5).map((b) => (
              <Link key={b.id} to={`/app/businesses/${b.id}`} className="card-interactive group w-56 shrink-0 overflow-hidden">
                <div className="relative h-28 overflow-hidden bg-canvas">
                  <img src={b.image} alt={b.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-transparent" />
                  <span className="absolute right-2 top-2 rounded-lg bg-dark/75 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                    {b.distance}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 p-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-ink">{b.name}</h3>
                    <p className="truncate text-xs text-ink-soft">{b.category}</p>
                  </div>
                  <span className="tabular inline-flex shrink-0 items-center gap-1 rounded-lg bg-success px-2 py-0.5 text-xs font-bold text-white">
                    <Star className="h-3 w-3 fill-white" /> {b.rating}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Urgent SOS Strip */}
        <Link to="/app/sos" className="card flex items-center gap-3.5 border-danger/30 bg-danger/[0.04] p-4 transition hover:border-danger/50 hover:bg-danger/[0.07]">
          <img src="/media/radar-live.gif" alt="" className="h-11 w-11 shrink-0 rounded-xl bg-danger/10 p-1" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-ink">{sosRequests.length} urgent requests near you</p>
            <p className="truncate text-xs text-ink-soft">{sosRequests[0].title} • {sosRequests[0].distance} away</p>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-danger text-white shadow-sm">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <PostComposer />

        {/* Community Feed */}
        <div className="min-w-0 w-full">
          <Tabs tabs={communityCategories} value={tab} onChange={setTab} className="mb-4" />
          <div className="grid min-w-0 grid-cols-1 gap-4">
            {posts.map((p) => <PostCard key={p.id} post={p} />)}
          </div>
        </div>
      </div>

      {/* Floating Quick SOS / Help Widget (shifts up when cart bar is visible) */}
      {showSosFab && (
        <div
          className={cn(
            'fixed right-3 z-30 flex items-center gap-1.5 rounded-2xl border border-line bg-surface/95 p-1.5 pr-2.5 shadow-pop backdrop-blur-md lg:right-6',
            cartCount > 0 ? 'bottom-36 lg:bottom-24' : 'bottom-20 lg:bottom-6',
          )}
        >
          <Link to="/app/sos" className="flex items-center gap-2 rounded-xl px-1.5 py-0.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-danger text-white shadow-sm">
              <Siren className="h-4 w-4" />
            </span>
            <span className="text-left">
              <span className="block text-[11px] font-extrabold leading-tight text-ink">Instant</span>
              <span className="block text-[11px] font-bold leading-tight text-danger">SOS Help</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setShowSosFab(false)}
            aria-label="Dismiss SOS quick button"
            className="flex h-6 w-6 items-center justify-center rounded-full bg-canvas text-ink-soft hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}
