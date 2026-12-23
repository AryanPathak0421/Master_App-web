import { useState } from 'react'
import { HandCoins, Megaphone, Check, Settings2 } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Toggle, Field, Input } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { revenueSources } from '../../mock/data'
import { inr } from '../../lib/cn'

const COLORS = ['#5936D9', '#FF7A21', '#16A36A', '#E5484D', '#3B82F6', '#8B5CF6', '#0EA5E9', '#DB2777']
const tooltipStyle = { borderRadius: 12, border: '1px solid #E9E7F1', fontSize: 13 }

export default function Revenue() {
  const toast = useToast()
  const [enabled, setEnabled] = useState(revenueSources.map(() => true))
  const total = revenueSources.reduce((s, r) => s + r.value, 0)

  return (
    <div className="grid gap-5">
      <PageHeader title="Advertisement & Revenue" subtitle="Configurable revenue sources" icon={HandCoins} />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-4 text-sm font-bold text-ink">Revenue mix — {inr(total)}/mo</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={revenueSources} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={95} paddingAngle={2}>
                {revenueSources.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => inr(v)} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-ink"><Settings2 className="h-4 w-4 text-primary" /> Revenue source controls</h3>
          <div className="grid gap-2.5">
            {revenueSources.map((r, i) => (
              <div key={r.name} className="flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                <div className="flex items-center gap-2.5"><span className="h-3 w-3 rounded-full" style={{ background: COLORS[i % COLORS.length] }} /><span className="text-sm font-semibold text-ink">{r.name}</span></div>
                <div className="flex items-center gap-3"><span className="text-sm font-bold text-ink">{inr(r.value)}</span><Toggle checked={enabled[i]} onChange={(v) => { setEnabled((s) => s.map((x, idx) => (idx === i ? v : x))); toast('Revenue source updated', { type: 'success' }) }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="mb-4 text-sm font-bold text-ink">Configurable charges</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Transaction commission (%)"><Input inputMode="numeric" placeholder="10" /></Field>
          <Field label="Event listing fee (₹)"><Input inputMode="numeric" placeholder="0" /></Field>
          <Field label="PIN-code ad rate (₹/day)"><Input inputMode="numeric" placeholder="99" /></Field>
          <Field label="Premium listing (₹)"><Input inputMode="numeric" placeholder="49" /></Field>
          <Field label="Promoted post (₹)"><Input inputMode="numeric" placeholder="29" /></Field>
          <Field label="Luggage fee (%)"><Input inputMode="numeric" placeholder="5" /></Field>
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-success/5 p-3 text-sm text-success"><Check className="mt-0.5 h-4 w-4 shrink-0" /> Members join with no registration fee. SOS & emergency requests are always free.</div>
        <Button className="mt-4" onClick={() => toast('Charges saved — applied platform-wide', { type: 'success' })}>Save charges</Button>
      </div>
    </div>
  )
}
