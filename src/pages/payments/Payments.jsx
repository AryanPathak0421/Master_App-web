import { useState } from 'react'
import { Wallet, ArrowDownLeft, ArrowUpRight, RotateCcw, Download, CreditCard, Smartphone, Building, Banknote } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Tabs } from '../../components/ui/Tabs'
import { StatusBadge, Badge } from '../../components/ui/Badge'
import { Stat } from '../../components/ui/Misc'
import { DataTable } from '../../components/ui/Table'
import { useToast } from '../../components/ui/Toast'
import { transactions, walletSummary } from '../../mock/data'
import { inr, cn } from '../../lib/cn'

const typeIcon = { Payment: ArrowUpRight, Earning: ArrowDownLeft, Refund: RotateCcw, Payout: Building }

export default function Payments() {
  const toast = useToast()
  const [tab, setTab] = useState('All')
  const [detail, setDetail] = useState(null)
  const list = tab === 'All' ? transactions : transactions.filter((t) => t.type === tab)

  const columns = [
    { key: 'ref', header: 'Transaction', render: (r) => {
      const Icon = typeIcon[r.type] || Wallet
      return <div className="flex items-center gap-2.5"><span className={cn('flex h-9 w-9 items-center justify-center rounded-lg', r.type === 'Earning' ? 'bg-success/10 text-success' : r.type === 'Refund' ? 'bg-warning/10 text-[#9a6a12]' : 'bg-primary/10 text-primary')}><Icon className="h-4 w-4" /></span><div><p className="font-semibold text-ink">{r.ref}</p><p className="text-xs text-ink-soft">{r.id}</p></div></div>
    }},
    { key: 'date', header: 'Date', render: (r) => <span className="text-ink-soft">{r.date}</span> },
    { key: 'method', header: 'Method', render: (r) => <Badge tone="neutral">{r.method}</Badge> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'amount', header: 'Amount', className: 'text-right', cellClassName: 'text-right', render: (r) => <span className={cn('font-bold', r.type === 'Earning' || r.type === 'Refund' ? 'text-success' : 'text-ink')}>{r.type === 'Earning' || r.type === 'Refund' ? '+' : ''}{inr(r.amount)}</span> },
  ]

  return (
    <div className="grid gap-5">
      <PageHeader title="Payments & Transactions" subtitle="Your wallet, earnings and payouts" icon={Wallet} tone="secondary"
        actions={<Button variant="outline" onClick={() => toast('Statement exported', { type: 'success' })}><Download className="h-4 w-4" /> Export</Button>} />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Wallet balance" value={inr(walletSummary.balance)} icon={Wallet} tone="primary" />
        <Stat label="Total earnings" value={inr(walletSummary.earnings)} icon={ArrowDownLeft} tone="success" />
        <Stat label="Paid out" value={inr(walletSummary.payouts)} icon={Building} tone="secondary" />
        <Stat label="Settlement pending" value={inr(walletSummary.pending)} icon={RotateCcw} tone="warning" />
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {[['UPI', Smartphone], ['Cards', CreditCard], ['Net banking', Building], ['Cash', Banknote]].map(([l, Icon]) => (
          <div key={l} className="card flex items-center gap-3 p-3.5"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-4 w-4" /></span><span className="text-sm font-semibold text-ink">{l}</span></div>
        ))}
      </div>

      <div className="card p-4 sm:p-5">
        <Tabs tabs={['All', 'Payment', 'Earning', 'Refund', 'Payout']} value={tab} onChange={setTab} className="mb-4" />
        <DataTable columns={columns} rows={list} onRowClick={setDetail} />
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title="Transaction details" size="sm">
        {detail && (
          <div className="grid gap-3">
            {[
              ['Transaction ID', detail.id], ['Reference', detail.ref], ['Amount', inr(detail.amount)],
              ['Platform commission', inr(detail.commission)], ['Seller / recipient amount', inr(detail.net)],
              ['Payment method', detail.method], ['Date & time', detail.date],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line pb-2 text-sm last:border-0"><span className="text-ink-soft">{k}</span><span className="font-semibold text-ink">{v}</span></div>
            ))}
            <div className="flex justify-between"><span className="text-sm text-ink-soft">Status</span><StatusBadge status={detail.status} /></div>
            <p className="mt-2 rounded-xl bg-canvas p-3 text-xs text-ink-soft">Commission and settlement values are configured by the platform admin, not fixed in the app.</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
