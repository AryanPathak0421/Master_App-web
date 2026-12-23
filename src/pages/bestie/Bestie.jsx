import { useState } from 'react'
import { Heart, Gift, CalendarHeart, Sparkles, UserPlus, MoreHorizontal, Lock, Star } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'
import { Badge } from '../../components/ui/Badge'
import { VisualBanner } from '../../components/ui/Banner'
import Avatar from '../../components/ui/Avatar'
import { Progress } from '../../components/ui/Misc'
import { useToast } from '../../components/ui/Toast'
import { besties } from '../../mock/data'
import { cn } from '../../lib/cn'

export default function Bestie() {
  const toast = useToast()
  const [tab, setTab] = useState('My Besties')
  const myBesties = besties.filter((b) => b.status === 'Bestie')
  const almost = besties.filter((b) => b.status === 'Almost')

  return (
    <div className="grid gap-5">
      <PageHeader title="My Bestie Corner" subtitle="Turn neighbours into lifelong friends" gif="/media/celebration-motion.gif" tone="danger" />

      <VisualBanner
        compact
        image="/images/banner-parties.jpg"
        gif="/media/celebration-motion.gif"
        eyebrow={`Circle • ${myBesties.length} / 10`}
        title="Your trusted Bestie circle"
        description="Neighbours connected for 3 continuous months unlock private chat, priority SOS alerts, and early party invites."
        tone="danger"
        rightSlot={
          <div className="hidden -space-x-3 sm:flex">
            {myBesties.map((b) => <Avatar key={b.id} name={b.name} size="md" ring />)}
          </div>
        }
      />

      <Tabs tabs={[{ value: 'My Besties', label: 'My Besties', count: myBesties.length }, { value: 'Almost', label: 'Almost a Bestie', count: almost.length }, { value: 'Perks', label: 'Perks' }]} value={tab} onChange={setTab} />

      {tab === 'My Besties' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {myBesties.map((b) => (
            <div key={b.id} className="card-interactive p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <Avatar name={b.name} size="lg" />
                <div className="flex-1">
                  <p className="flex flex-wrap items-center gap-1.5 font-bold text-ink">
                    {b.name} <Badge tone="danger"><Heart className="h-3 w-3 fill-current" /> Bestie</Badge>
                  </p>
                  <p className="text-sm text-ink-soft">{b.interactions} interactions • 3 months</p>
                </div>
                <button className="rounded-lg p-1.5 text-ink-soft hover:bg-canvas"><MoreHorizontal className="h-5 w-5" /></button>
              </div>
              <div className="mt-3.5 flex gap-2">
                <Button size="sm" variant="soft" className="flex-1" onClick={() => toast('Opening private bestie chat', { type: 'info' })}><Heart className="h-4 w-4" /> Chat</Button>
                <Button size="sm" variant="outline" onClick={() => toast('Shared plan created', { type: 'success' })}>Plan together</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Almost' && (
        <div className="grid gap-4">
          {almost.map((b) => (
            <div key={b.id} className="card p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <Avatar name={b.name} size="md" />
                <div className="flex-1">
                  <p className="font-bold text-ink">{b.name}</p>
                  <p className="text-sm text-ink-soft">Month {b.months} of 3 • {b.interactions} interactions</p>
                </div>
                <Button size="sm" onClick={() => toast('Bestie request sent', { type: 'success' })}><UserPlus className="h-4 w-4" /> Request</Button>
              </div>
              <div className="mt-3.5">
                <div className="mb-1.5 flex justify-between text-xs font-semibold text-ink-soft"><span>Connection progress</span><span className="tabular">{b.progress}%</span></div>
                <Progress value={b.progress} tone="danger" />
                <div className="mt-2.5 flex gap-1.5">
                  {[1, 2, 3].map((m) => (
                    <span key={m} className={cn('flex-1 rounded-full py-1 text-center text-[11px] font-semibold', m <= b.months ? 'bg-danger/10 text-danger' : 'bg-canvas text-ink-soft')}>Month {m}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Perks' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            [Heart, 'Private bestie chat', 'A dedicated, private space to chat with your besties.'],
            [Star, 'Priority SOS alerts', 'Your besties see your help requests first.'],
            [Gift, 'Early food access', 'Get first dibs on their new food listings.'],
            [Sparkles, 'Early party invites', 'Invited before parties open to everyone.'],
            [CalendarHeart, 'Birthday reminders', 'Never miss a bestie birthday or anniversary.'],
            [Lock, 'Bestie-only posts', 'Share updates visible only to your circle.'],
          ].map(([Icon, t, d]) => (
            <div key={t} className="card-interactive flex items-start gap-3 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-danger/10 text-danger"><Icon className="h-5 w-5" /></span>
              <div><p className="font-bold text-ink">{t}</p><p className="text-sm text-ink-soft">{d}</p></div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
