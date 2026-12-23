import { useState } from 'react'
import { Bell, Send, Smartphone, Mail, MessageSquare, Plus, Moon } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'
import { Badge } from '../../components/ui/Badge'
import { Field, Input, Textarea, Select, Toggle, ChipSelect } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'

const templates = [
  { id: 't1', name: 'Welcome new member', channel: 'Push', category: 'Onboarding' },
  { id: 't2', name: 'SOS near you', channel: 'Push', category: 'SOS' },
  { id: 't3', name: 'Order confirmed', channel: 'SMS', category: 'Food' },
  { id: 't4', name: 'Weekly digest', channel: 'Email', category: 'Community' },
]
const chIcon = { Push: Smartphone, SMS: MessageSquare, Email: Mail }

export default function Notifications() {
  const toast = useToast()
  const [tab, setTab] = useState('Compose')
  const [channels, setChannels] = useState(['Push'])

  return (
    <div className="grid gap-5">
      <PageHeader title="Notifications" subtitle="Push, SMS & email campaigns" icon={Bell} />
      <Tabs tabs={['Compose', 'Templates', 'Settings']} value={tab} onChange={setTab} />

      {tab === 'Compose' && (
        <div className="card p-5">
          <div className="grid gap-4">
            <Field label="Channels"><ChipSelect options={['Push', 'SMS', 'Email']} value={channels} onChange={setChannels} multiple /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Audience"><Select>{['All members', 'City: Pune', 'Active last 7 days', 'Chefs only', 'Businesses'].map((o) => <option key={o}>{o}</option>)}</Select></Field>
              <Field label="Category"><Select>{['Announcement', 'Promotion', 'SOS', 'Event', 'System'].map((o) => <option key={o}>{o}</option>)}</Select></Field>
            </div>
            <Field label="Title"><Input placeholder="Notification title" /></Field>
            <Field label="Message"><Textarea rows={3} placeholder="Write your message…" /></Field>
            <div className="flex items-center gap-2 rounded-xl bg-canvas p-3 text-sm text-ink-soft"><Moon className="h-4 w-4" /> Quiet hours (10 PM – 7 AM) are respected automatically.</div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => toast('Saved as draft', { type: 'info' })}>Save draft</Button>
              <Button onClick={() => toast('Notification sent to audience', { type: 'success' })}><Send className="h-4 w-4" /> Send now</Button>
            </div>
          </div>
        </div>
      )}

      {tab === 'Templates' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {templates.map((t) => {
            const Icon = chIcon[t.channel]
            return (
              <div key={t.id} className="card flex items-center gap-3 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                <div className="flex-1"><p className="font-semibold text-ink">{t.name}</p><p className="text-xs text-ink-soft">{t.category}</p></div>
                <Badge tone="neutral">{t.channel}</Badge>
                <Button size="sm" variant="ghost">Edit</Button>
              </div>
            )
          })}
          <button onClick={() => toast('New template', { type: 'info' })} className="card flex items-center justify-center gap-2 border-2 border-dashed border-line p-4 text-sm font-semibold text-ink-soft hover:border-primary hover:text-primary"><Plus className="h-4 w-4" /> New template</button>
        </div>
      )}

      {tab === 'Settings' && (
        <div className="card divide-y divide-line">
          {[['Push notifications', 'FCM / APNs delivery', true], ['SMS notifications', 'Transactional SMS gateway', true], ['Email notifications', 'Digests & receipts', true], ['City-wise overrides', 'Per-city notification rules', false]].map(([t, d, on]) => (
            <div key={t} className="p-4"><Toggle label={t} description={d} checked={on} onChange={() => toast('Setting updated', { type: 'success' })} /></div>
          ))}
        </div>
      )}
    </div>
  )
}
