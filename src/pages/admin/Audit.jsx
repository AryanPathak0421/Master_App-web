import { useState } from 'react'
import { ScrollText, Search, ArrowRight, Download } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Select } from '../../components/ui/Form'
import Avatar from '../../components/ui/Avatar'
import { useToast } from '../../components/ui/Toast'
import { auditLogs } from '../../mock/data'

export default function Audit() {
  const toast = useToast()
  const [q, setQ] = useState('')
  const [module, setModule] = useState('All')

  let rows = auditLogs
  if (q) rows = rows.filter((l) => l.action.toLowerCase().includes(q.toLowerCase()) || l.admin.toLowerCase().includes(q.toLowerCase()))
  if (module !== 'All') rows = rows.filter((l) => l.module === module)

  return (
    <div className="grid gap-5">
      <PageHeader title="Audit Logs" subtitle="Every sensitive admin action, recorded" icon={ScrollText}
        actions={<Button variant="outline" onClick={() => toast('Audit log exported', { type: 'success' })}><Download className="h-4 w-4" /> Export</Button>} />

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search actions or admins…" className="input pl-10" />
          </div>
          <Select value={module} onChange={(e) => setModule(e.target.value)} className="sm:w-48"><option>All</option>{['Finance', 'Users', 'Community', 'Cities'].map((m) => <option key={m}>{m}</option>)}</Select>
        </div>
      </div>

      <div className="card divide-y divide-line">
        {rows.map((l) => (
          <div key={l.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Avatar name={l.admin} size="sm" />
              <div><p className="text-sm font-semibold text-ink">{l.admin}</p><p className="text-xs text-ink-soft">{l.time}</p></div>
            </div>
            <div className="flex-1">
              <p className="text-sm text-ink"><span className="font-semibold">{l.action}</span></p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                <Badge tone="neutral">{l.module}</Badge>
                <span className="flex items-center gap-1.5 text-ink-soft">
                  <span className="rounded bg-danger/10 px-1.5 py-0.5 font-medium text-danger line-through">{l.from}</span>
                  <ArrowRight className="h-3 w-3" />
                  <span className="rounded bg-success/10 px-1.5 py-0.5 font-medium text-success">{l.to}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-ink-soft">Audit history is retained for sensitive administrative operations.</p>
    </div>
  )
}
