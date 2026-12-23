import { useState } from 'react'
import { Users, Search, Filter, BadgeCheck, Ban, CheckCircle2, AlertTriangle, Eye } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal, { ConfirmDialog } from '../../components/ui/Modal'
import { Segmented } from '../../components/ui/Tabs'
import { Badge, VerifiedBadge } from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import { DataTable } from '../../components/ui/Table'
import { Select } from '../../components/ui/Form'
import { Pagination } from '../../components/ui/Misc'
import { useToast } from '../../components/ui/Toast'
import { adminUsers } from '../../mock/data'
import { cn } from '../../lib/cn'

export default function AdminUsers() {
  const toast = useToast()
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('All')
  const [city, setCity] = useState('All')
  const [detail, setDetail] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [page, setPage] = useState(1)

  let rows = adminUsers
  if (q) rows = rows.filter((u) => u.name.toLowerCase().includes(q.toLowerCase()) || u.phone.includes(q))
  if (status !== 'All') rows = rows.filter((u) => u.status === status)
  if (city !== 'All') rows = rows.filter((u) => u.city === city)

  const columns = [
    { key: 'name', header: 'Member', render: (u) => (
      <div className="flex items-center gap-3"><Avatar name={u.name} size="sm" /><div><p className="flex items-center gap-1 font-semibold text-ink">{u.name} {u.verified && <VerifiedBadge className="h-3.5 w-3.5" />}</p><p className="text-xs text-ink-soft">{u.phone}</p></div></div>
    )},
    { key: 'city', header: 'Location', render: (u) => <div><p className="text-ink">{u.city}</p><p className="text-xs text-ink-soft">{u.area}</p></div> },
    { key: 'roles', header: 'Roles', render: (u) => <div className="flex flex-wrap gap-1">{u.roles.map((r) => <Badge key={r} tone="neutral">{r}</Badge>)}</div> },
    { key: 'reports', header: 'Reports', render: (u) => u.reports > 0 ? <Badge tone="danger">{u.reports}</Badge> : <span className="text-ink-soft">—</span> },
    { key: 'status', header: 'Status', render: (u) => <Badge tone={u.status === 'Active' ? 'success' : 'danger'} dot>{u.status}</Badge> },
    { key: 'actions', header: '', render: (u) => <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); setDetail(u) }}><Eye className="h-4 w-4" /></Button> },
  ]

  return (
    <div className="grid gap-5">
      <PageHeader title="User Management" subtitle={`${adminUsers.length} members`} icon={Users} />

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or phone…" className="input pl-10" />
          </div>
          <Select value={city} onChange={(e) => setCity(e.target.value)} className="sm:w-40"><option>All</option><option>Pune</option><option>Mumbai</option><option>Bangalore</option><option>Delhi</option></Select>
          <Segmented options={['All', 'Active', 'Suspended']} value={status} onChange={setStatus} />
        </div>
      </div>

      <div className="card p-4 sm:p-5">
        <DataTable columns={columns} rows={rows} onRowClick={setDetail} />
        <Pagination page={page} pages={3} onChange={setPage} />
      </div>

      {/* detail */}
      <Modal open={!!detail} onClose={() => setDetail(null)} title="Member details" size="md"
        footer={detail && <div className="flex w-full justify-between">
          <Button variant="outline" onClick={() => toast('Warning issued', { type: 'info' })}><AlertTriangle className="h-4 w-4" /> Issue warning</Button>
          {detail.status === 'Active'
            ? <Button variant="danger" onClick={() => setConfirm(detail)}><Ban className="h-4 w-4" /> Suspend</Button>
            : <Button variant="success" onClick={() => { toast('Account reactivated', { type: 'success' }); setDetail(null) }}><CheckCircle2 className="h-4 w-4" /> Reactivate</Button>}
        </div>}>
        {detail && (
          <div className="grid gap-4">
            <div className="flex items-center gap-3"><Avatar name={detail.name} size="lg" /><div><p className="flex items-center gap-1 text-lg font-bold text-ink">{detail.name} {detail.verified && <VerifiedBadge />}</p><p className="text-sm text-ink-soft">{detail.phone}</p></div></div>
            <div className="grid grid-cols-2 gap-3">
              {[['City', detail.city], ['Area', detail.area], ['Joined', detail.joined], ['Status', detail.status], ['Reports', detail.reports], ['Roles', detail.roles.join(', ')]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-canvas p-3"><p className="text-xs text-ink-soft">{k}</p><p className="font-semibold text-ink">{v}</p></div>
              ))}
            </div>
            <div><p className="mb-2 text-sm font-bold text-ink">Activity history</p><div className="grid gap-1.5 text-sm text-ink-soft">{['Posted in community — 2h ago', 'Completed a food order — 1d ago', 'Listed an item in Buy & Sell — 3d ago'].map((a) => <p key={a} className="rounded-lg bg-canvas px-3 py-2">{a}</p>)}</div></div>
          </div>
        )}
      </Modal>

      <ConfirmDialog open={!!confirm} onClose={() => setConfirm(null)} tone="danger" title="Suspend account?"
        message={confirm ? `${confirm.name} will lose access until reactivated. This is logged in the audit trail.` : ''} confirmLabel="Suspend"
        onConfirm={() => { toast('Account suspended', { type: 'success' }); setConfirm(null); setDetail(null) }} />
    </div>
  )
}
