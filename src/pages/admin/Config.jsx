import { useState } from 'react'
import { Settings, Radius, Globe, ToggleLeft, Percent, Clock, Save } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'
import { Badge } from '../../components/ui/Badge'
import { Field, Input, Select, Toggle } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'

const flags = [
  ['Yummy Tummy', true], ['Market Run', true], ['Share Luggage', true], ['Neighbour Parties', true],
  ['Bestie Corner', true], ['Business Mode', true], ['Interactive Map', true], ['Ghost Mode', true],
  ['Promoted posts', false], ['PIN-code ads', true],
]

export default function Config() {
  const toast = useToast()
  const [tab, setTab] = useState('General')
  const [on, setOn] = useState(flags.map(([, v]) => v))

  return (
    <div className="grid gap-5">
      <PageHeader title="Platform Configuration" subtitle="Radius, categories, languages, feature flags & rules" icon={Settings}
        actions={<Button onClick={() => toast('Configuration saved', { type: 'success' })}><Save className="h-4 w-4" /> Save all</Button>} />
      <Tabs tabs={['General', 'Feature flags', 'Rules']} value={tab} onChange={setTab} />

      {tab === 'General' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card p-5">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-ink"><Radius className="h-4 w-4 text-primary" /> Radius & discovery</h3>
            <div className="grid gap-4">
              <Field label="Default discovery radius (km)"><Input inputMode="numeric" defaultValue="3" /></Field>
              <Field label="Min radius (km)"><Input inputMode="numeric" defaultValue="0.5" /></Field>
              <Field label="Max radius (km)"><Input inputMode="numeric" defaultValue="10" /></Field>
            </div>
          </div>
          <div className="card p-5">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-ink"><Globe className="h-4 w-4 text-primary" /> Languages & categories</h3>
            <div className="grid gap-4">
              <Field label="Supported languages"><Input defaultValue="English, Hindi, Marathi, Kannada" /></Field>
              <Field label="Default language"><Select><option>English</option><option>Hindi</option></Select></Field>
              <Field label="Marketplace categories"><Input defaultValue="Furniture, Mobiles, Electronics, …" /></Field>
            </div>
          </div>
        </div>
      )}

      {tab === 'Feature flags' && (
        <div className="card p-4">
          <div className="grid gap-1 sm:grid-cols-2">
            {flags.map(([name], i) => (
              <div key={name} className="flex items-center justify-between rounded-xl p-3 hover:bg-canvas">
                <span className="text-sm font-semibold text-ink">{name}</span>
                <Toggle checked={on[i]} onChange={(v) => { setOn((s) => s.map((x, idx) => (idx === i ? v : x))); toast(`${name} ${v ? 'enabled' : 'disabled'}`, { type: 'info' }) }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Rules' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card p-5">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-ink"><Percent className="h-4 w-4 text-primary" /> Commission & subscriptions</h3>
            <div className="grid gap-4">
              <Field label="Default commission (%)"><Input inputMode="numeric" defaultValue="10" /></Field>
              <Field label="Silver plan (₹/mo)"><Input inputMode="numeric" defaultValue="499" /></Field>
              <Field label="Gold plan (₹/mo)"><Input inputMode="numeric" defaultValue="1499" /></Field>
            </div>
          </div>
          <div className="card p-5">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-ink"><Clock className="h-4 w-4 text-primary" /> Matching & expiry</h3>
            <div className="grid gap-4">
              <Field label="SOS matching radius (km)"><Input inputMode="numeric" defaultValue="1" /></Field>
              <Field label="Listing expiry (days)"><Input inputMode="numeric" defaultValue="30" /></Field>
              <Field label="Food expiry grace (min)"><Input inputMode="numeric" defaultValue="30" /></Field>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
