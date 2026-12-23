import { KeyRound, Check, Minus, Shield } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { adminRoles, permissionModules, permissionMatrix } from '../../mock/data'
import { cn } from '../../lib/cn'

export default function Roles() {
  return (
    <div className="grid gap-5">
      <PageHeader title="Roles & Permissions" subtitle="Role-based access control (RBAC)" icon={KeyRound} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {adminRoles.map((r) => (
          <div key={r.role} className="card p-4">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Shield className="h-5 w-5" /></span>
              <Badge tone="neutral">{r.users} users</Badge>
            </div>
            <h3 className="mt-3 font-bold text-ink">{r.role}</h3>
            <Badge tone="primary" className="mt-1">{r.scope}</Badge>
            <p className="mt-2 text-sm text-ink-soft">{r.desc}</p>
          </div>
        ))}
      </div>

      <div className="card p-4 sm:p-5">
        <h3 className="mb-4 text-sm font-bold text-ink">Role-wise access matrix</h3>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wide text-ink-soft">
                <th className="px-3 py-3 text-left font-semibold">Role</th>
                {permissionModules.map((m) => <th key={m} className="px-2 py-3 text-center font-semibold">{m}</th>)}
              </tr>
            </thead>
            <tbody>
              {Object.entries(permissionMatrix).map(([role, mods]) => (
                <tr key={role} className="border-b border-line/70 last:border-0">
                  <td className="px-3 py-3 font-semibold text-ink">{role}</td>
                  {permissionModules.map((m) => (
                    <td key={m} className="px-2 py-3 text-center">
                      {mods.includes(m)
                        ? <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-success/10 text-success"><Check className="h-4 w-4" /></span>
                        : <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-canvas text-ink-soft/40"><Minus className="h-4 w-4" /></span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-soft">City Admins see only their own city's data. Super Admin sees everything. Every change is written to the audit log.</p>
      </div>
    </div>
  )
}
