import { useState } from 'react'
import {
  Users, Activity, UserPlus, Store, Utensils, Tag, Siren, IndianRupee, TrendingUp, Calendar,
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import PageHeader from '../../components/ui/PageHeader'
import { Stat } from '../../components/ui/Misc'
import { Segmented } from '../../components/ui/Tabs'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { adminStats, userGrowth, revenueData, cityDistribution, moduleUsage } from '../../mock/data'

const iconMap = { users: Users, activity: Activity, userplus: UserPlus, store: Store, utensils: Utensils, tag: Tag, siren: Siren, rupee: IndianRupee }
const COLORS = ['#5936D9', '#FF7A21', '#16A36A', '#E5484D', '#3B82F6']

function ChartCard({ title, children, action, className = '' }) {
  return (
    <div className={`card p-4 sm:p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold text-ink">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  )
}

const tooltipStyle = { borderRadius: 12, border: '1px solid #E9E7F1', fontSize: 13, boxShadow: '0 8px 30px rgba(33,26,56,0.12)' }

export default function Dashboard() {
  const [range, setRange] = useState('6m')

  return (
    <div className="grid gap-5">
      <PageHeader title="Dashboard" subtitle="Platform overview & analytics"
        actions={<Segmented options={[{ value: '30d', label: '30d' }, { value: '3m', label: '3m' }, { value: '6m', label: '6m' }]} value={range} onChange={setRange} />} />

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {adminStats.map((s) => <Stat key={s.label} label={s.label} value={s.value} delta={s.delta} icon={iconMap[s.icon]} tone={s.tone} />)}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* User growth */}
        <ChartCard title="User growth" className="lg:col-span-2" action={<Badge tone="success"><TrendingUp className="h-3 w-3" /> +6.4%</Badge>}>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={userGrowth} margin={{ left: 0, right: 6, top: 6 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5936D9" stopOpacity={0.25} /><stop offset="100%" stopColor="#5936D9" stopOpacity={0} /></linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FF7A21" stopOpacity={0.2} /><stop offset="100%" stopColor="#FF7A21" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E9E7F1" vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 12, fill: '#777487' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#777487' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${Math.round(v / 1000)}k`} width={40} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => v.toLocaleString('en-IN')} />
              <Area type="monotone" dataKey="users" stroke="#5936D9" strokeWidth={2.5} fill="url(#g1)" name="Total" />
              <Area type="monotone" dataKey="active" stroke="#FF7A21" strokeWidth={2.5} fill="url(#g2)" name="Active" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* City distribution */}
        <ChartCard title="City-wise members">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={cityDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {cityDistribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Revenue */}
        <ChartCard title="Revenue breakdown">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={revenueData} margin={{ left: 0, right: 6, top: 6 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E9E7F1" vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 12, fill: '#777487' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#777487' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} width={40} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => `₹${v.toLocaleString('en-IN')}`} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="commission" stackId="a" fill="#5936D9" name="Commission" radius={[0, 0, 0, 0]} />
              <Bar dataKey="subscriptions" stackId="a" fill="#FF7A21" name="Subscriptions" />
              <Bar dataKey="ads" stackId="a" fill="#16A36A" name="Ads" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Module usage */}
        <ChartCard title="Module usage">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={moduleUsage} layout="vertical" margin={{ left: 20, right: 16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E9E7F1" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#777487' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#777487' }} axisLine={false} tickLine={false} width={72} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v}%`} />
              <Bar dataKey="value" fill="#5936D9" radius={[0, 6, 6, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* SOS performance + quick info */}
      <div className="grid gap-5 lg:grid-cols-3">
        <ChartCard title="SOS response performance" action={<Badge tone="success">Avg 4.2 min</Badge>}>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={userGrowth.map((d, i) => ({ m: d.m, resp: [8.2, 7.1, 6.4, 5.8, 4.9, 4.2][i] }))} margin={{ left: 0, right: 6 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E9E7F1" vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 12, fill: '#777487' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#777487' }} axisLine={false} tickLine={false} width={34} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v} min`} />
              <Line type="monotone" dataKey="resp" stroke="#E5484D" strokeWidth={2.5} dot={{ r: 3 }} name="Response time" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="card p-5 lg:col-span-2">
          <h3 className="mb-4 text-sm font-bold text-ink">Quick summary</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              ['Completed requests', '9,842', 'text-success'], ['Total transactions', '48,120', 'text-primary'],
              ['Pending settlements', '₹2.4L', 'text-warning'], ['Active subscriptions', '1,284', 'text-secondary-600'],
              ['Reports open', '14', 'text-danger'], ['Cities live', '4', 'text-primary'],
            ].map(([l, v, c]) => (
              <div key={l} className="rounded-xl bg-canvas p-4"><p className={`text-xl font-extrabold ${c}`}>{v}</p><p className="text-xs text-ink-soft">{l}</p></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
