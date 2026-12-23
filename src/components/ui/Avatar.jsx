import { cn, initials } from '../../lib/cn'

const palette = [
  'bg-primary', 'bg-secondary', 'bg-success', 'bg-[#E5484D]',
  'bg-[#3B82F6]', 'bg-[#8B5CF6]', 'bg-[#0EA5E9]', 'bg-[#DB2777]',
]
function colorFor(name = '') {
  let h = 0
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h)
  return palette[Math.abs(h) % palette.length]
}

const sizes = {
  xs: 'h-7 w-7 text-[11px]',
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-xl',
}

export default function Avatar({ name = '?', src, size = 'md', className, ring }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white overflow-hidden',
        sizes[size],
        !src && colorFor(name),
        ring && 'ring-2 ring-white',
        className,
      )}
      title={name}
    >
      {src ? (
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        initials(name)
      )}
    </span>
  )
}
