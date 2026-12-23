import { Link } from 'react-router-dom'
import {
  Users, Siren, UtensilsCrossed, ShoppingBag, ShoppingCart, Luggage, PartyPopper, Store, ArrowRight,
} from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { VisualBanner } from '../components/ui/Banner'

const actions = [
  { to: '/app/community', icon: Users, label: 'Community post', desc: 'Share an update, poll or event', tone: 'bg-primary/10 text-primary' },
  { to: '/app/sos', icon: Siren, label: 'Help request', desc: 'Ask neighbours for urgent help', tone: 'bg-danger/10 text-danger' },
  { to: '/app/food', icon: UtensilsCrossed, label: 'Food listing', desc: 'List homemade or surplus food', tone: 'bg-secondary/10 text-secondary-600' },
  { to: '/app/marketplace', icon: ShoppingBag, label: 'Sell an item', desc: 'Post to the local marketplace', tone: 'bg-primary/10 text-primary' },
  { to: '/app/market-run', icon: ShoppingCart, label: 'Market trip', desc: 'Offer to shop for neighbours', tone: 'bg-success/10 text-success' },
  { to: '/app/luggage', icon: Luggage, label: 'Travel trip', desc: 'Carry parcels between cities', tone: 'bg-primary/10 text-primary' },
  { to: '/app/parties', icon: PartyPopper, label: 'Host a party', desc: 'Organise a get-together', tone: 'bg-secondary/10 text-secondary-600' },
  { to: '/app/businesses', icon: Store, label: 'Business listing', desc: 'List your shop or service', tone: 'bg-primary/10 text-primary' },
]

export default function Create() {
  return (
    <div className="mx-auto max-w-3xl grid gap-5">
      <PageHeader title="Create something" subtitle="What would you like to share with your neighbourhood?" gif="/media/celebration-motion.gif" />
      <VisualBanner
        compact
        image="/images/hero-neighbourhood.jpg"
        eyebrow="Share Locally"
        title="Post to your neighbourhood in seconds"
        description="Choose a module below to publish an update, sell an item, list homemade food, or host an event."
        tone="primary"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {actions.map((a) => (
          <Link key={a.to} to={a.to} className="card-interactive group flex items-center gap-4 p-4">
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${a.tone}`}><a.icon className="h-6 w-6" /></span>
            <div className="flex-1"><p className="font-bold text-ink">{a.label}</p><p className="text-sm text-ink-soft">{a.desc}</p></div>
            <ArrowRight className="h-5 w-5 text-ink-soft transition group-hover:translate-x-0.5 group-hover:text-primary" />
          </Link>
        ))}
      </div>
    </div>
  )
}
