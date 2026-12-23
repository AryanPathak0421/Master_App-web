import { cn } from '../../lib/cn'

const variants = {
  primary:
    'bg-primary text-white hover:bg-primary-600 active:bg-primary-700 shadow-sm shadow-primary/20',
  secondary:
    'bg-secondary text-white hover:bg-secondary-600 active:bg-secondary-600 shadow-sm shadow-secondary/20',
  outline:
    'bg-surface text-ink border border-line hover:bg-canvas hover:border-primary/40',
  ghost: 'bg-transparent text-ink-soft hover:bg-primary/5 hover:text-primary',
  danger: 'bg-danger text-white hover:brightness-95 shadow-sm shadow-danger/20',
  success: 'bg-success text-white hover:brightness-95',
  soft: 'bg-primary/10 text-primary hover:bg-primary/15',
}

const sizes = {
  sm: 'h-9 px-3.5 text-sm rounded-xl gap-1.5',
  md: 'h-11 px-5 text-sm rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-xl gap-2',
  icon: 'h-10 w-10 rounded-xl',
}

export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  className,
  children,
  full,
  loading,
  disabled,
  ...props
}) {
  return (
    <Tag
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-150 outline-none focus-visible:ring-4 focus-visible:ring-primary/20 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
        variants[variant],
        sizes[size],
        full && 'w-full',
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      )}
      {children}
    </Tag>
  )
}
