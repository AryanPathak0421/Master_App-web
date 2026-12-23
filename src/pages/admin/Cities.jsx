import { useState } from 'react'
import { Building2, Plus, MapPin, Globe, Users, Layers } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Badge } from '../../components/ui/Badge'
import { DataTable } from '../../components/ui/Table'
import { Field, Input, Select } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { adminCities } from '../../mock/data'

export default function Cities() {
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [detail, setDetail] = useState(null)

  const columns = [
    { key: 'name', header: 'City', render: (c) => <div className="flex items-center gap-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><Building2 className="h-4 w-4" /></span><span className="font-semibold text-ink">{c.name}</span></div> },
    { key: 'zones', header: 'Zones', render: (c) => <span className="text-ink">{c.zones}</span> },
    { key: 'areas', header: 'Areas', render: (c) => <span className="text-ink">{c.areas}</span> },
    { key: 'members', header: 'Members', render: (c) => <span className="text-ink">{c.members.toLocaleString('en-IN')}</span> },
    { key: 'moderators', header: 'Moderators', render: (c) => <span className="text-ink">{c.moderators}</span> },
    { key: 'languages', header: 'Languages', render: (c) => <div className="flex flex-wrap gap-1">{c.languages.map((l) => <Badge key={l} tone="neutral">{l}</Badge>)}</div> },
    { key: 'status', header: 'Status', render: (c) => <Badge tone={c.status === 'Active' ? 'success' : 'warning'} dot>{c.status}</Badge> },
  ]

  return (
    <div className="grid gap-5">
      <PageHeader title="City / Zone / Area" subtitle="Manage the City › Zone › Area hierarchy" icon={Building2}
        actions={<Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Add city</Button>} />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[['Cities', adminCities.length, Building2], ['Zones', 22, Layers], ['Areas', 195, MapPin], ['Languages', 6, Globe]].map(([l, v, Icon]) => (
          <div key={l} className="card flex items-center gap-3 p-4"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span><div><p className="text-xl font-extrabold text-ink">{v}</p><p className="text-xs text-ink-soft">{l}</p></div></div>
        ))}
      </div>

      <div className="card p-4 sm:p-5">
        <DataTable columns={columns} rows={adminCities} onRowClick={setDetail} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add a new city" size="md"
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => { toast('City created', { type: 'success' }); setOpen(false) }}>Create city</Button></>}>
        <div className="grid gap-4">
          <Field label="City name" required><Input placeholder="e.g. Hyderabad" /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Number of zones"><Input inputMode="numeric" placeholder="4" /></Field>
            <Field label="Status"><Select><option>Beta</option><option>Active</option></Select></Field>
          </div>
          <Field label="Supported languages"><Input placeholder="English, Hindi, Telugu" /></Field>
          <Field label="Default discovery radius (km)"><Input inputMode="numeric" placeholder="3" /></Field>
        </div>
      </Modal>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name} subtitle="City configuration" size="md"
        footer={<Button variant="outline" onClick={() => setDetail(null)}>Close</Button>}>
        {detail && (
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-3">
              {[['Zones', detail.zones], ['Areas', detail.areas], ['Members', detail.members.toLocaleString('en-IN')], ['Moderators', detail.moderators]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-canvas p-3"><p className="text-xs text-ink-soft">{k}</p><p className="font-semibold text-ink">{v}</p></div>
              ))}
            </div>
            <div><p className="mb-2 text-sm font-bold text-ink">Zones</p><div className="flex flex-wrap gap-2">{['East Zone', 'West Zone', 'North Zone', 'South Zone'].slice(0, detail.zones).map((z) => <Badge key={z} tone="primary">{z}</Badge>)}</div></div>
            <div><p className="mb-2 text-sm font-bold text-ink">Languages</p><div className="flex flex-wrap gap-2">{detail.languages.map((l) => <Badge key={l} tone="neutral">{l}</Badge>)}</div></div>
          </div>
        )}
      </Modal>
    </div>
  )
}
