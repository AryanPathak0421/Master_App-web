import { useState } from 'react'
import { Siren, Clock, MapPin, Radio, Settings2, Users, AlertTriangle } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { Field, Input, Toggle } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { adminSos } from '../../mock/data'
import { cn, timeAgo } from '../../lib/cn'

const urgencyTone = { Emergency: 'danger', Urgent: 'secondary', Normal: 'neutral' }

export default function SosMonitor() {
  const toast = useToast()
  const [tab, setTab] = useState('Live')

  return (
    <div className="grid gap-5">
      <PageHeader title="SOS Monitor" subtitle="Live emergency & help-request monitoring" gif="/media/radar-live.gif" tone="danger" />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[['Active now', adminSos.length, 'text-danger'], ['Emergency', 2, 'text-danger'], ['Avg response', '4.2 min', 'text-success'], ['Fulfilled today', 86, 'text-primary']].map(([l, v, c]) => (
          <div key={l} className="card p-4"><p className={cn('text-xl font-extrabold', c)}>{v}</p><p className="text-xs text-ink-soft">{l}</p></div>
        ))}
      </div>

      <Tabs tabs={['Live', 'Controls']} value={tab} onChange={setTab} />

      {tab === 'Live' ? (
        <div className="grid gap-3">
          {adminSos.map((s) => (
            <div key={s.id} className={cn('card overflow-hidden', s.urgency === 'Emergency' && 'border-danger/40')}>
              <div className={cn('h-1', s.urgency === 'Emergency' ? 'bg-danger' : s.urgency === 'Urgent' ? 'bg-secondary' : 'bg-line')} />
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-danger/10 text-danger"><Siren className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><p className="font-bold text-ink">{s.title}</p><Badge tone={urgencyTone[s.urgency]}>{s.urgency}</Badge></div>
                  <p className="text-sm text-ink-soft">{s.category} • by {s.requester}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <span className="flex items-center gap-1 text-ink-soft"><MapPin className="h-3.5 w-3.5" /> {s.area}</span>
                  <span className="flex items-center gap-1 text-ink-soft"><Users className="h-3.5 w-3.5" /> {s.helpers}</span>
                  <span className="flex items-center gap-1 text-ink-soft"><Clock className="h-3.5 w-3.5 text-danger" /> {s.expiresIn}</span>
                  <StatusBadge status={s.responseStatus} />
                </div>
                <Button size="sm" variant="outline" onClick={() => toast('Re-broadcasting to wider radius', { type: 'info' })}><Radio className="h-4 w-4" /> Re-broadcast</Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card p-5">
          <h3 className="mb-4 flex items-center gap-2 font-bold text-ink"><Settings2 className="h-5 w-5 text-primary" /> SOS configuration</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Matching radius (km)"><Input inputMode="numeric" defaultValue="1" /></Field>
            <Field label="Emergency radius (km)"><Input inputMode="numeric" defaultValue="3" /></Field>
            <Field label="Notification waves"><Input inputMode="numeric" defaultValue="3" /></Field>
            <Field label="Request expiry (min)"><Input inputMode="numeric" defaultValue="45" /></Field>
          </div>
          <div className="mt-4 grid gap-3">
            <div className="card p-4"><Toggle label="Auto re-broadcast unmatched requests" checked onChange={() => {}} /></div>
            <div className="card p-4"><Toggle label="Misuse penalties for false SOS" description="Strike system for repeated misuse" checked onChange={() => {}} /></div>
            <div className="card p-4"><Toggle label="Keep SOS always free" description="Emergency requests can never be charged" checked onChange={() => {}} /></div>
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-danger/5 p-3 text-sm text-danger"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> SOS requests must never replace official emergency services (112 / 108).</div>
          <Button className="mt-4" onClick={() => toast('SOS configuration saved', { type: 'success' })}>Save configuration</Button>
        </div>
      )}
    </div>
  )
}
