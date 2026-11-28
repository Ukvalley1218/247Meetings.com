import { useId } from 'react'

/** Labelled number input with a unit suffix, clamped to [min, max]. */
export default function NumberField({ label, hint, value, onChange, min = 0, max, step = 1, unit }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const raw = e.target.value
            if (raw === '') return onChange('')
            let n = Number(raw)
            if (Number.isNaN(n)) return
            if (max != null) n = Math.min(n, max)
            onChange(Math.max(min, n))
          }}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="h-11 w-full rounded-input border border-border-strong bg-surface px-3.5 pr-16 text-[15px] tabular-nums focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20"
        />
        {unit && <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-muted">{unit}</span>}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  )
}
