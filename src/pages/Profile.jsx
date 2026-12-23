import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Camera, MapPin, Star, Shield, Store, Wallet, Settings, Edit3, ChefHat,
  ChevronRight, LogOut,
} from 'lucide-react'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Avatar from '../components/ui/Avatar'
import { Badge, VerifiedBadge } from '../components/ui/Badge'
import { Field, Input, Textarea, ChipSelect, Toggle } from '../components/ui/Form'
import { useToast } from '../components/ui/Toast'
import { useApp } from '../context/AppContext'

const allInterests = ['Food', 'Fitness', 'Community', 'Pets', 'Parenting', 'Tech', 'Travel', 'Music', 'Gardening', 'Books']

export default function Profile() {
  const { user, neighbourhood, businessMode, setBusinessMode } = useApp()
  const toast = useToast()
  const [editOpen, setEditOpen] = useState(false)
  const [interests, setInterests] = useState(user.interests)

  const links = [
    { to: '/app/payments', label: 'Payments & wallet', icon: Wallet },
    { to: '/app/safety', label: 'Trust & safety', icon: Shield },
    { to: '/app/activity', label: 'My activity', icon: Star },
  ]

  return (
    <div className="grid gap-5">
      <div className="card overflow-hidden">
        <div className="relative h-32 overflow-hidden bg-dark sm:h-40">
          <img src="/images/hero-neighbourhood.jpg" alt="Profile cover" className="h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />
        </div>
        <div className="px-5 pb-5">
          <div className="relative -mt-10 flex items-end justify-between">
            <div className="relative">
              <Avatar name={user.name} size="xl" className="ring-4 ring-surface shadow-md" />
              <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow transition hover:bg-primary-600" aria-label="Change photo">
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <Button size="sm" variant="outline" onClick={() => setEditOpen(true)}><Edit3 className="h-4 w-4" /> Edit profile</Button>
          </div>
          <div className="mt-3">
            <h1 className="flex items-center gap-1.5 text-xl font-extrabold text-ink">{user.name} <VerifiedBadge /></h1>
            <p className="mt-0.5 text-sm text-ink-soft">{user.bio}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-primary" /> {neighbourhood.name}, {neighbourhood.city}</span>
              <span>Joined {user.joined}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {user.roles.map((r) => <Badge key={r} tone="primary">{r === 'Chef' ? <ChefHat className="h-3 w-3" /> : null} {r}</Badge>)}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4 text-center">
          <p className="tabular text-2xl font-extrabold text-primary">{user.trustScore}</p>
          <p className="text-xs font-medium text-ink-soft">Trust score</p>
        </div>
        <div className="card p-4 text-center">
          <p className="tabular flex items-center justify-center gap-1 text-2xl font-extrabold text-primary">
            {user.rating} <Star className="h-4 w-4 fill-warning text-warning" />
          </p>
          <p className="text-xs font-medium text-ink-soft">Rating</p>
        </div>
        <div className="card p-4 text-center">
          <p className="tabular text-2xl font-extrabold text-primary">2</p>
          <p className="text-xs font-medium text-ink-soft">Besties</p>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="mb-3 font-bold text-ink">Interests</h3>
        <div className="flex flex-wrap gap-2">{interests.map((i) => <Badge key={i} tone="neutral">{i}</Badge>)}</div>
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary-600"><Store className="h-5 w-5" /></span>
            <div>
              <p className="font-semibold text-ink">Business Mode</p>
              <p className="text-xs text-ink-soft">Upgrade your account to list a business</p>
            </div>
          </div>
          <Toggle checked={businessMode} onChange={(v) => { setBusinessMode(v); toast(v ? 'Business Mode enabled' : 'Business Mode disabled', { type: 'info' }) }} />
        </div>
      </div>

      <div className="card divide-y divide-line overflow-hidden">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="flex items-center gap-3 p-4 transition hover:bg-canvas">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><l.icon className="h-5 w-5" /></span>
            <span className="flex-1 font-semibold text-ink">{l.label}</span>
            <ChevronRight className="h-5 w-5 text-ink-soft" />
          </Link>
        ))}
        <Link to="/admin" className="flex items-center gap-3 p-4 transition hover:bg-canvas">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-dark/10 text-dark"><Settings className="h-5 w-5" /></span>
          <span className="flex-1 font-semibold text-ink">Super Admin Panel</span>
          <ChevronRight className="h-5 w-5 text-ink-soft" />
        </Link>
        <Link to="/" className="flex items-center gap-3 p-4 text-danger transition hover:bg-danger/5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-danger/10"><LogOut className="h-5 w-5" /></span>
          <span className="flex-1 font-semibold">Log out</span>
        </Link>
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit profile" size="md"
        footer={<><Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button><Button onClick={() => { toast('Profile updated', { type: 'success' }); setEditOpen(false) }}>Save changes</Button></>}>
        <div className="grid gap-4">
          <Field label="Full name"><Input defaultValue={user.name} /></Field>
          <Field label="Bio"><Textarea rows={2} defaultValue={user.bio} /></Field>
          <Field label="Interests"><ChipSelect options={allInterests} value={interests} onChange={setInterests} multiple /></Field>
        </div>
      </Modal>
    </div>
  )
}
