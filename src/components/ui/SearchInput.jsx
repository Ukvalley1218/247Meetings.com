import { useId } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/cn'

/** Search box with a clear button. Controlled: pass `value` and `onChange(value)`. */
export default function SearchInput({ value, onChange, placeholder = 'Search', label = 'Search', className }) {
  const id = useId()
  return (
    <div className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-faint" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-full border border-border-strong bg-surface pl-10 pr-10 text-sm placeholder:text-faint focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-surface-2"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  )
}
