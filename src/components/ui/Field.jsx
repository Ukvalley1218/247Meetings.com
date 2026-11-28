import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useI18n } from '@/hooks/useI18n'

const control =
  'w-full rounded-input border bg-surface px-3.5 text-[15px] text-fg placeholder:text-faint transition-[border-color,box-shadow] focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20'

/**
 * Labelled form control with hint, soft warning and error text.
 * `as`: 'input' | 'textarea' | 'select' (pass `options` for select).
 */
export function Field({
  label,
  name,
  as = 'input',
  type = 'text',
  required,
  hint,
  warning,
  error,
  options = [],
  className,
  ...props
}) {
  const { t } = useI18n()
  const id = useId()
  const hintId = hint ? `${id}-hint` : null
  const noteId = error || warning ? `${id}-note` : null
  const describedBy = [hintId, noteId].filter(Boolean).join(' ') || undefined
  const border = error ? 'border-danger' : 'border-border-strong'

  const common = {
    id,
    name,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    ...props,
  }

  let input
  if (as === 'textarea') {
    input = <textarea {...common} className={cn(control, border, 'min-h-28 resize-y py-3')} />
  } else if (as === 'select') {
    input = (
      <div className="relative">
        <select {...common} defaultValue="" className={cn(control, border, 'h-11 appearance-none pr-10')}>
          <option value="" disabled>
            {t('form.select', 'Select…')}
          </option>
          {options.map((option) => {
            // An option is a string, or { value, label } when the shown text is translated
            const { value, label } = typeof option === 'string' ? { value: option, label: option } : option
            return (
              <option key={value} value={value}>
                {label}
              </option>
            )
          })}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        />
      </div>
    )
  } else {
    input = <input type={type} {...common} className={cn(control, border, 'h-11')} />
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {required && (
          <span aria-hidden="true" className="text-danger-text">
            {' '}
            *
          </span>
        )}
      </label>
      {input}
      {hint && (
        <p id={hintId} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {(error || warning) && (
        <p id={noteId} className={cn('mt-1.5 text-xs font-medium', error ? 'text-danger-text' : 'text-warn-text')}>
          {error || warning}
        </p>
      )}
    </div>
  )
}

export function Checkbox({ name, required, error, children, className }) {
  const id = useId()
  return (
    <div className={className}>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-4 shrink-0 accent-[var(--accent)]"
        />
        <label htmlFor={id} className="text-sm leading-snug text-muted">
          {children}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-danger-text">
          {error}
        </p>
      )}
    </div>
  )
}

/** Hidden field bots fill and humans never see. */
export function Honeypot({ name }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name={name} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}
