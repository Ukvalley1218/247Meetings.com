import { cn } from '@/lib/cn'

/** Single-select chip row. `options`: [{ id, label }]; `value` is the selected id. */
export default function FilterChips({ options, value, onChange, label, className }) {
  return (
    <div role="group" aria-label={label} className={cn('no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0', className)}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            'h-9 shrink-0 rounded-full border px-3.5 text-sm font-semibold transition-colors',
            value === option.id
              ? 'border-accent bg-accent text-on-accent'
              : 'border-border bg-surface text-muted hover:border-border-strong hover:text-fg',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
