import { BadgeCheck, Star, Shield } from 'lucide-react'
import { cn } from '../../lib/cn'

const tones = {
  neutral: 'bg-canvas text-ink-soft border-line',
  primary: 'bg-primary/10 text-primary border-primary/20',
  secondary: 'bg-secondary/10 text-secondary-600 border-secondary/20',
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-[#9a6a12] border-warning/20',
  danger: 'bg-danger/10 text-danger border-danger/20',
  dark: 'bg-dark text-white border-dark',
}

export function Badge({ tone = 'neutral', className, children, dot }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        tones[tone],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

export function VerifiedBadge({ className }) {
  return (
    <BadgeCheck
      className={cn('h-4 w-4 text-primary fill-primary/15', className)}
      aria-label="Verified"
    />
  )
}

const statusTone = {
  Posted: 'primary', Matched: 'primary', 'On the Way': 'warning', Shopping: 'warning',
  'Out for Handover': 'warning', 'Bill Uploaded': 'warning', 'In Transit': 'warning',
  'Picked Up': 'warning', Delivered: 'success', Reached: 'success', Completed: 'success',
  'Reached City': 'success', Booked: 'primary', Accepted: 'primary', Open: 'success',
  Pending: 'warning', Processing: 'warning', Successful: 'success', Failed: 'danger',
  'Refund initiated': 'warning', Refunded: 'neutral', 'Settlement pending': 'warning',
  Settled: 'success', Active: 'success', Suspended: 'danger', Closed: 'neutral',
  Approved: 'success', Rejected: 'danger', Expired: 'neutral', Urgent: 'secondary',
  Emergency: 'danger', Normal: 'neutral', Free: 'success', Paid: 'primary',
  Open_now: 'success',
}

export function StatusBadge({ status, className }) {
  return (
    <Badge tone={statusTone[status] || 'neutral'} dot className={className}>
      {status}
    </Badge>
  )
}

const chefTone = { Gold: 'warning', Silver: 'neutral', Bronze: 'secondary' }
export function ChefBadge({ level = 'Bronze', className }) {
  return (
    <Badge tone={chefTone[level]} className={className}>
      <Shield className="h-3 w-3" /> {level} Chef
    </Badge>
  )
}

export function Rating({ value = 0, count, size = 'sm', className }) {
  const s = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <span className={cn('inline-flex items-center gap-1 text-ink-soft', className)}>
      <Star className={cn(s, 'fill-warning text-warning')} />
      <span className="font-semibold text-ink text-sm">{value.toFixed(1)}</span>
      {count != null && <span className="text-xs">({count})</span>}
    </span>
  )
}
