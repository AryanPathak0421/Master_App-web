import { useState } from 'react'
import { BadgeIndianRupee, Download, IndianRupee, TrendingUp, RotateCcw, Building, Check } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { Stat } from '../../components/ui/Misc'
import { DataTable } from '../../components/ui/Table'
import { useToast } from '../../components/ui/Toast'
import { transactions, settlements } from '../../mock/data'
import { inr, cn } from '../../lib/cn'

export default function Finance() {
  const toast = useToast()
  const [tab, setTab] = useState('Transactions')

  const txnCols = [
    { key: 'ref', header: 'Reference', render: (r) => <div><p className="font-semibold text-ink">{r.ref}</p><p className="text-xs text-ink-soft">{r.id}</p></div> },
    { key: 'amount', header: 'Amount', render: (r) => <span className="font-semibold text-ink">{inr(r.amount)}</span> },
    { key: 'commission', header: 'Commission', render: (r) => <span className="text-ink-soft">{inr(r.commission)}</span> },
    { key: 'net', header: 'Net', render: (r) => <span className="text-ink-soft">{inr(r.net)}</span> },
    { key: 'method', header: 'Method', render: (r) => <Badge tone="neutral">{r.method}</Badge> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ]
  const setCols = [
    { key: 'party', header: 'Party', render: (r) => <span className="font-semibold text-ink">{r.party}</span> },
    { key: 'gross', header: 'Gross', render: (r) => <span className="text-ink">{inr(r.gross)}</span> },
    { key: 'commission', header: 'Commission', render: (r) => <span className="text-ink-soft">{inr(r.commission)}</span> },
    { key: 'net', header: 'Payout', render: (r) => <span className="font-semibold text-ink">{inr(r.net)}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'actions', header: '', render: (r) => r.status.includes('pending') ? <Button size="sm" variant="success" onClick={(e) => { e.stopPropagation(); toast('Settlement processed', { type: 'success' }) }}><Check className="h-4 w-4" /> Settle</Button> : <span className="text-xs text-ink-soft">Done</span> },
  ]

  return (
    <div className="grid gap-5">
      <PageHeader title="Payments & Finance" subtitle="Transactions, commissions, settlements & payouts" icon={BadgeIndianRupee}
        actions={<Button variant="outline" onClick={() => toast('Finance report exported', { type: 'success' })}><Download className="h-4 w-4" /> Export</Button>} />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Platform revenue" value="₹8.4L" delta="+9.7%" icon={IndianRupee} tone="success" />
        <Stat label="Commissions" value="₹3.3L" delta="+12%" icon={TrendingUp} tone="primary" />
        <Stat label="Refunds" value="₹42K" icon={RotateCcw} tone="warning" />
        <Stat label="Pending settlements" value="₹2.4L" icon={Building} tone="secondary" />
      </div>

      <div className="card p-4 sm:p-5">
        <Tabs tabs={['Transactions', 'Settlements', 'Payouts']} value={tab} onChange={setTab} className="mb-4" />
        {tab === 'Transactions' && <DataTable columns={txnCols} rows={transactions} />}
        {(tab === 'Settlements' || tab === 'Payouts') && <DataTable columns={setCols} rows={settlements} />}
      </div>

      <div className="card p-4 text-sm text-ink-soft">
        Platform charges, seller earnings and user payments are shown separately. Commission percentages are configured by the admin, never hard-coded.
      </div>
    </div>
  )
}
