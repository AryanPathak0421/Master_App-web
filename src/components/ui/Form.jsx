import { useRef, useState } from 'react'
import { ChevronDown, Upload, X } from 'lucide-react'
import { cn } from '../../lib/cn'

export function Field({ label, hint, error, required, children }) {
  return (
    <div>
      {label && (
        <label className="label">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="mt-1 text-xs font-medium text-danger">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-ink-soft">{hint}</p>
      ) : null}
    </div>
  )
}

export function Input({ className, error, ...props }) {
  return <input className={cn('input', error && 'border-danger focus:ring-danger/10', className)} {...props} />
}

export function Textarea({ className, error, rows = 4, ...props }) {
  return (
    <textarea
      rows={rows}
      className={cn('input resize-none', error && 'border-danger', className)}
      {...props}
    />
  )
}

export function Select({ className, children, error, ...props }) {
  return (
    <div className="relative">
      <select
        className={cn('input appearance-none pr-9', error && 'border-danger', className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
    </div>
  )
}

export function Toggle({ checked, onChange, label, description }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4">
      {(label || description) && (
        <span>
          {label && <span className="block text-sm font-semibold text-ink">{label}</span>}
          {description && <span className="block text-xs text-ink-soft">{description}</span>}
        </span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange?.(!checked)}
        className={cn(
          'relative h-6 w-11 shrink-0 rounded-full transition',
          checked ? 'bg-primary' : 'bg-line',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all',
            checked ? 'left-[22px]' : 'left-0.5',
          )}
        />
      </button>
    </label>
  )
}

export function ChipSelect({ options, value, onChange, multiple }) {
  const toggle = (opt) => {
    if (multiple) {
      const set = new Set(value || [])
      set.has(opt) ? set.delete(opt) : set.add(opt)
      onChange([...set])
    } else {
      onChange(opt)
    }
  }
  const isActive = (opt) => (multiple ? (value || []).includes(opt) : value === opt)
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          type="button"
          key={opt}
          onClick={() => toggle(opt)}
          className={cn('chip', isActive(opt) && 'chip-active')}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

/** Image upload preview grid (local object URLs, dev-only mock) */
export function ImageUpload({ max = 8, value = [], onChange, label = 'Add photos' }) {
  const inputRef = useRef()
  const add = (files) => {
    const incoming = Array.from(files).slice(0, max - value.length)
    const urls = incoming.map((f) => URL.createObjectURL(f))
    onChange([...value, ...urls])
  }
  const remove = (i) => onChange(value.filter((_, idx) => idx !== i))
  return (
    <div>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
        {value.map((url, i) => (
          <div key={i} className="group relative aspect-square overflow-hidden rounded-xl border border-line">
            <img src={url} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute right-1 top-1 rounded-full bg-dark/70 p-1 text-white opacity-0 transition group-hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        {value.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-line text-ink-soft transition hover:border-primary hover:text-primary"
          >
            <Upload className="h-5 w-5" />
            <span className="text-[11px] font-medium">{label}</span>
          </button>
        )}
      </div>
      <p className="mt-1.5 text-xs text-ink-soft">
        {value.length}/{max} photos
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => add(e.target.files)}
      />
    </div>
  )
}

/** Simple required-field validator helper */
export function useForm(initial, validators = {}) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const set = (k, v) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const validate = () => {
    const next = {}
    for (const [k, fn] of Object.entries(validators)) {
      const msg = fn(values[k], values)
      if (msg) next[k] = msg
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }
  return { values, errors, set, validate, setValues }
}
