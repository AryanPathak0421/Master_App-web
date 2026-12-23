import { Link } from 'react-router-dom'
import {
  Users, Siren, UtensilsCrossed, ShoppingBag, ShoppingCart, Luggage, PartyPopper,
  Heart, Store, Map, MessageCircle, Wallet, Shield, ArrowRight, MapPin, CheckCircle2,
  Sparkles, Clock, Radio,
} from 'lucide-react'
import Button from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { VisualBanner } from '../components/ui/Banner'
import BrandLogo from '../components/ui/BrandLogo'

const modules = [
  { icon: Users, name: 'Community', desc: 'Local feed, notices, events & discussions', tone: 'primary' },
  { icon: Siren, name: 'SOS & Help', desc: 'Urgent help matched with neighbours', tone: 'danger' },
  { icon: UtensilsCrossed, name: 'Yummy Tummy', desc: 'Homemade & surplus food nearby', tone: 'secondary' },
  { icon: ShoppingBag, name: 'Buy & Sell', desc: 'Hyperlocal marketplace', tone: 'primary' },
  { icon: ShoppingCart, name: 'Market Run', desc: 'Shop together, save trips', tone: 'success' },
  { icon: Luggage, name: 'Share Luggage', desc: 'Trusted travel couriers', tone: 'primary' },
  { icon: PartyPopper, name: 'Neighbour Parties', desc: 'Host & join get-togethers', tone: 'secondary' },
  { icon: Heart, name: 'Bestie Corner', desc: 'Turn neighbours into friends', tone: 'danger' },
  { icon: Store, name: 'Local Businesses', desc: 'Discover shops & services', tone: 'primary' },
  { icon: Map, name: 'Nearby Map', desc: 'Everything around you, mapped', tone: 'success' },
  { icon: MessageCircle, name: 'Real-time Chat', desc: 'Safe, masked messaging', tone: 'primary' },
  { icon: Wallet, name: 'Payments', desc: 'Wallet, payouts & refunds', tone: 'secondary' },
]
const toneBg = {
  primary: 'bg-primary/10 text-primary', danger: 'bg-danger/10 text-danger',
  secondary: 'bg-secondary/10 text-secondary-600', success: 'bg-success/10 text-success',
}

export default function Landing() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-canvas">
      <header className="sticky top-0 z-30 w-full border-b border-line bg-surface/90 shadow-nav backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/">
            <BrandLogo />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-ink-soft md:flex">
            <a href="#modules" className="transition hover:text-primary">Modules</a>
            <a href="#highlights" className="transition hover:text-primary">Highlights</a>
            <a href="#how" className="transition hover:text-primary">How it works</a>
            <Link to="/admin" className="transition hover:text-primary">Admin</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button as={Link} to="/onboarding" variant="outline" size="sm" className="hidden sm:inline-flex">Sign in</Button>
            <Button as={Link} to="/app" size="sm">Open app <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </header>

      {/* Split Hero with editorial photography + animated live radar GIF */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 top-32 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Badge tone="secondary" className="mb-5">
              <MapPin className="h-3.5 w-3.5" /> Hyperlocal • Pune, Mumbai, Bangalore &amp; Delhi
            </Badge>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl xl:text-6xl">
              Your neighbourhood,{' '}
              <span className="bg-gradient-to-r from-primary via-primary-500 to-secondary bg-clip-text text-transparent">
                finally connected.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Communicate, help each other, buy and sell locally, share homemade meals, organise
              gatherings and get urgent assistance — all within a few hundred metres of home.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as={Link} to="/onboarding" size="lg" className="w-full sm:w-auto">
                Join your neighbourhood <ArrowRight className="h-5 w-5" />
              </Button>
              <Button as={Link} to="/app" variant="outline" size="lg" className="w-full sm:w-auto">
                Explore live app
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
              {['No registration fee', 'SOS always free', 'Approximate location only'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success" /> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-line bg-dark shadow-pop">
                <img
                  src="/images/hero-neighbourhood.jpg"
                  alt="Modern connected neighbourhood community"
                  className="h-[300px] w-full object-cover sm:h-[400px]"
                />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-dark/75 via-transparent to-transparent" />
              </div>

              {/* Floating live radar badge */}
              <div className="glass animate-float absolute -top-4 right-4 flex items-center gap-3 rounded-2xl p-3 shadow-pop sm:right-6">
                <img src="/media/radar-live.gif" alt="" className="h-11 w-11 rounded-xl bg-primary/10 p-1" />
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-success">
                    <Radio className="h-3.5 w-3.5" /> Live Now
                  </p>
                  <p className="text-sm font-extrabold text-ink">342 neighbours online</p>
                </div>
              </div>

              {/* Floating food preview card */}
              <div className="glass absolute -bottom-5 left-4 right-4 flex items-center gap-3 rounded-2xl p-3 shadow-pop sm:left-6 sm:right-auto sm:w-80">
                <img src="/images/food-rajma.jpg" alt="Homemade Rajma Chawal" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-secondary-600">Yummy Tummy • 400 m</p>
                  <p className="truncate text-sm font-extrabold text-ink">Homemade Rajma Chawal</p>
                  <p className="flex items-center gap-1 text-xs text-ink-soft"><Clock className="h-3 w-3" /> Ready by 6:30 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[
              ['15', 'Functional modules'],
              ['48K+', 'Verified members'],
              ['4', 'Cities live'],
              ['₹8.4L', 'Monthly GMV'],
            ].map(([v, l]) => (
              <div key={l} className="card p-4 text-center sm:p-5">
                <p className="tabular text-2xl font-extrabold text-primary sm:text-3xl">{v}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Visual Banners */}
      <section id="highlights" className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <VisualBanner
            image="/images/banner-food.jpg"
            gif="/media/chef-steam.gif"
            eyebrow="Yummy Tummy"
            title="Fresh home-cooked meals next door"
            description="Order nutritious dishes from verified home chefs or claim surplus food shared by neighbours."
            ctaLabel="Explore Yummy Tummy"
            ctaTo="/app/food"
            tone="secondary"
          />
          <VisualBanner
            image="/images/banner-parties.jpg"
            gif="/media/celebration-motion.gif"
            eyebrow="Community & Parties"
            title="Meet neighbours, host gatherings"
            description="Join weekend clean-ups, potlucks, rooftop music nights, and build your trusted Bestie circle."
            ctaLabel="See local events"
            ctaTo="/app/parties"
            tone="primary"
          />
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <Badge tone="primary" className="mb-3"><Sparkles className="h-3.5 w-3.5" /> Complete Ecosystem</Badge>
          <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">One app, many ways to belong</h2>
          <p className="mt-3 text-ink-soft">The same account lets you be a buyer, seller, helper, host and cook.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <Link to="/app" key={m.name} className="card-interactive group p-5">
              <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition group-hover:scale-105 ${toneBg[m.tone]}`}>
                <m.icon className="h-6 w-6" />
              </div>
              <h3 className="flex items-center gap-1.5 text-base font-bold text-ink">
                {m.name}
                <ArrowRight className="h-4 w-4 -translate-x-1 text-primary opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
              </h3>
              <p className="mt-1 text-sm text-ink-soft">{m.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">Join in under 60 seconds</h2>
            <p className="mt-2 text-ink-soft">Quick OTP verification, area discovery, and immediate access.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Verify your number', 'Sign up with your mobile and OTP — Google sign-in optional.'],
              ['02', 'Find your area', 'Use GPS, a PIN code or pick your society manually.'],
              ['03', 'Set up your profile', 'Add a photo, interests and your discovery radius.'],
              ['04', 'Start connecting', 'Land on your local feed with welcome tips.'],
            ].map(([n, t, d]) => (
              <div key={n} className="card p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-sm font-extrabold text-primary">{n}</span>
                <h3 className="mt-4 text-base font-bold text-ink">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button as={Link} to="/onboarding" size="lg">Get started <ArrowRight className="h-5 w-5" /></Button>
          </div>
        </div>
      </section>

      {/* Safety strip */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <VisualBanner
          image="/images/banner-safety.jpg"
          gif="/media/shield-pulse.gif"
          eyebrow="Trust & Privacy First"
          title="Built on verified trust and safety"
          description="Verified profiles, dynamic trust scores, traveller KYC, ghost mode, and approximate-only location sharing. Your exact GPS coordinates are never exposed."
          ctaLabel="Visit the Safety Centre"
          ctaTo="/app/safety"
          tone="success"
        />
      </section>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-7 text-sm text-ink-soft sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <BrandLogo size="sm" />
            <span>• Hyperlocal Community Platform</span>
          </div>
          <p>Demo UI • © 2026 BudgetAddaa E-Commerce Services</p>
        </div>
      </footer>
    </div>
  )
}
