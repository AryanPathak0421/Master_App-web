import { useState } from 'react'
import {
  Shield, BadgeCheck, Star, Flag, UserX, Lock, Download, Trash2,
  AlertTriangle, FileWarning, Phone, ShieldCheck,
} from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ui/Button'
import { ConfirmDialog } from '../../components/ui/Modal'
import { VisualBanner } from '../../components/ui/Banner'
import { Toggle } from '../../components/ui/Form'
import { Progress } from '../../components/ui/Misc'
import { useToast } from '../../components/ui/Toast'
import { useApp } from '../../context/AppContext'

export default function Safety() {
  const { user } = useApp()
  const toast = useToast()
  const [ghost, setGhost] = useState(false)
  const [locVis, setLocVis] = useState(true)
  const [confirm, setConfirm] = useState(null)

  return (
    <div className="grid gap-5">
      <PageHeader title="Trust & Safety Centre" subtitle="Your safety, privacy and moderation tools" gif="/media/shield-pulse.gif" tone="success" />

      <VisualBanner
        compact
        image="/images/banner-safety.jpg"
        gif="/media/shield-pulse.gif"
        eyebrow="Verified Identity"
        title={`Trust Score ${user.trustScore} / 100`}
        description="Your exact GPS coordinates stay private. Only approximate neighbourhood distance is shared with neighbours."
        tone="success"
        rightSlot={
          <div className="hidden rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-right backdrop-blur-md sm:block">
            <p className="flex items-center justify-end gap-1 text-xl font-extrabold text-white">
              <Star className="h-4 w-4 fill-warning text-warning" /> {user.rating}
            </p>
            <p className="text-[11px] font-medium text-white/75">Community rating</p>
          </div>
        }
      />

      {/* Trust score progress */}
      <div className="card p-4 sm:p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-1.5 font-bold text-ink"><BadgeCheck className="h-4 w-4 text-success" /> Verification completeness</span>
          <span className="tabular font-extrabold text-success">{user.trustScore}%</span>
        </div>
        <div className="mt-2.5"><Progress value={user.trustScore} tone="success" /></div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Privacy */}
        <section className="card p-5">
          <h3 className="mb-4 flex items-center gap-2 font-bold text-ink"><Lock className="h-5 w-5 text-primary" /> Privacy &amp; location</h3>
          <div className="grid gap-4">
            <Toggle label="Ghost mode" description="Hide your location pin from the map" checked={ghost} onChange={(v) => { setGhost(v); toast(v ? 'Ghost mode on' : 'Ghost mode off', { type: 'info' }) }} />
            <div className="h-px bg-line" />
            <Toggle label="Approximate location visible" description="Neighbours see only your area, never exact coordinates" checked={locVis} onChange={setLocVis} />
            <div className="h-px bg-line" />
            <div className="flex items-start gap-2 rounded-xl bg-success/5 p-3 text-sm text-success"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Your exact GPS coordinates are never shared with anyone.</div>
          </div>
        </section>

        {/* Account security */}
        <section className="card p-5">
          <h3 className="mb-4 flex items-center gap-2 font-bold text-ink"><Shield className="h-5 w-5 text-primary" /> Account &amp; data</h3>
          <div className="grid gap-2.5">
            {[['Account security', 'Password & login devices', 'Manage'], ['Blocked users', '2 blocked', 'View']].map(([t, d, a]) => (
              <div key={t} className="flex items-center justify-between rounded-xl border border-line p-3"><div><p className="text-sm font-semibold text-ink">{t}</p><p className="text-xs text-ink-soft">{d}</p></div><Button size="sm" variant="ghost">{a}</Button></div>
            ))}
            <button onClick={() => toast("Data export requested — you'll get a link by email", { type: 'success' })} className="flex items-center justify-between rounded-xl border border-line p-3 text-left transition hover:bg-canvas"><div className="flex items-center gap-2"><Download className="h-4 w-4 text-ink-soft" /><span className="text-sm font-semibold text-ink">Export my data</span></div></button>
            <button onClick={() => setConfirm('delete')} className="flex items-center justify-between rounded-xl border border-danger/30 p-3 text-left transition hover:bg-danger/5"><div className="flex items-center gap-2"><Trash2 className="h-4 w-4 text-danger" /><span className="text-sm font-semibold text-danger">Delete account</span></div></button>
          </div>
        </section>
      </div>

      {/* Reporting */}
      <section className="card p-5">
        <h3 className="mb-4 flex items-center gap-2 font-bold text-ink"><Flag className="h-5 w-5 text-danger" /> Report &amp; moderation</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[[Flag, 'Report a user'], [FileWarning, 'Report a listing'], [AlertTriangle, 'Report a post'], [UserX, 'Report a chat']].map(([Icon, t]) => (
            <button key={t} onClick={() => toast('Report submitted to moderators', { type: 'success' })} className="card-interactive flex flex-col items-center gap-2 p-4 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-danger/10 text-danger"><Icon className="h-5 w-5" /></span>
              <span className="text-xs font-semibold text-ink">{t}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Content safety */}
      <section className="card p-5">
        <h3 className="mb-4 flex items-center gap-2 font-bold text-ink"><AlertTriangle className="h-5 w-5 text-warning" /> Content safety guidelines</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            'Prohibited items (medicines, weapons, alcohol) are blocked across all modules',
            'Suspicious & duplicate listings are automatically flagged for review',
            'Travellers must complete KYC before carrying parcels',
            'Food listings require a food-safety acknowledgement (FSSAI optional)',
            'Abusive content can be reported and is reviewed by area moderators',
            'SOS & emergency requests are always free and never commercial',
          ].map((t) => (
            <div key={t} className="flex items-start gap-2 rounded-xl bg-canvas p-3 text-sm text-ink"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {t}</div>
          ))}
        </div>
      </section>

      {/* Emergency */}
      <section className="card border-danger/30 bg-danger/[0.04] p-5">
        <h3 className="flex items-center gap-2 font-bold text-danger"><Phone className="h-5 w-5" /> Emergency services</h3>
        <p className="mt-1 text-sm text-ink-soft">In a real emergency, always contact official services first.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href="tel:112" className="rounded-xl bg-danger px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-danger/25">112 Emergency</a>
          <a href="tel:108" className="rounded-xl border border-danger/40 bg-surface px-4 py-2.5 text-sm font-bold text-danger">108 Ambulance</a>
          <a href="tel:100" className="rounded-xl border border-danger/40 bg-surface px-4 py-2.5 text-sm font-bold text-danger">100 Police</a>
        </div>
      </section>

      <ConfirmDialog open={confirm === 'delete'} onClose={() => setConfirm(null)} tone="danger" title="Delete account?"
        message="This permanently deletes your account and data. This action cannot be undone." confirmLabel="Delete account"
        onConfirm={() => { setConfirm(null); toast('Account deletion is disabled in this demo', { type: 'warning' }) }} />
    </div>
  )
}
