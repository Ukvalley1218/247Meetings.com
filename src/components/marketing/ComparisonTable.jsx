import { useState } from 'react'
import { Check, X } from 'lucide-react'
import Reveal from '@/components/marketing/Reveal'
import { cn } from '@/lib/cn'

function Value({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-2 text-ok-text">
        <span className="grid size-6 place-items-center rounded-full bg-ok-soft">
          <Check aria-hidden="true" className="size-3.5" />
        </span>
        <span className="sr-only">Yes</span>
      </span>
    )
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-2 text-faint">
        <span className="grid size-6 place-items-center rounded-full bg-surface-2">
          <X aria-hidden="true" className="size-3.5" />
        </span>
        <span className="sr-only">No</span>
      </span>
    )
  }
  return <span className="text-sm leading-snug">{value}</span>
}

/** The "not stated" marker used across compare pages (content/compare/shared.js). */
const NOT_STATED_PREFIX = 'Not stated'

const offers = (v) => v === true || (typeof v === 'string' && /^yes\b/i.test(v.trim()))
const notStated = (v) => typeof v === 'string' && v.startsWith(NOT_STATED_PREFIX)

/**
 * Classify a row from its values, factually (the scoreboard is computed, never typed by hand,
 * and never claims a "winner": compare pages need legal review).
 */
function kind(row) {
  if (notStated(row.them) || notStated(row.us)) return 'unstated'
  if (offers(row.us) && offers(row.them)) return 'both'
  if (row.us === false || row.them === false) return 'gap'
  return 'different'
}

/**
 * Side-by-side comparison as an instrument panel. `columns`: [ours, theirs];
 * `rows`: [{ label, us, them }] with values true / false / string. A scoreboard counts the rows
 * by outcome, a switch shows only the rows that differ, and rows build in as they scroll in.
 */
export default function ComparisonTable({ columns, rows, caption }) {
  const [onlyDiff, setOnlyDiff] = useState(false)
  const counts = rows.reduce((acc, row) => ({ ...acc, [kind(row)]: (acc[kind(row)] ?? 0) + 1 }), {})
  const visible = onlyDiff ? rows.filter((row) => kind(row) !== 'both') : rows
  const score = [
    { id: 'both', label: 'Both offer it', color: 'var(--ok)' },
    { id: 'different', label: 'Different approach', color: 'var(--accent)' },
    { id: 'gap', label: 'Offered by one side', color: 'var(--stage-reply)' },
    { id: 'unstated', label: `Not in ${columns[1]}’s public docs`, color: 'var(--faint)' },
  ]

  return (
    <div>
      {/* Scoreboard + switch */}
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap gap-2" aria-label="Comparison summary">
          {score.filter((s) => counts[s.id]).map((s) => (
            <li key={s.id} className="glass min-w-[9rem] rounded-2xl px-4 py-2.5">
              <span className="block font-display text-2xl font-semibold tabular-nums" style={{ color: s.color }}>
                {counts[s.id] ?? 0}
              </span>
              <span className="block text-xs text-muted">{s.label}</span>
            </li>
          ))}
        </ul>
        <label className="inline-flex cursor-pointer items-center gap-3 self-start text-sm font-medium lg:self-auto">
          <input type="checkbox" className="peer sr-only" checked={onlyDiff} onChange={(e) => setOnlyDiff(e.target.checked)} />
          <span
            aria-hidden="true"
            className="relative h-6 w-11 rounded-full border border-border-strong bg-surface-2 transition-colors peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-accent after:absolute after:left-0.5 after:top-0.5 after:size-4.5 after:rounded-full after:bg-fg after:transition-transform peer-checked:after:translate-x-5 peer-checked:after:bg-on-accent"
          />
          Show only differences
        </label>
      </div>

      <div className="glass overflow-x-auto overflow-y-hidden rounded-card">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-2/5 px-5 py-4 text-sm font-semibold text-muted">
                Capability
              </th>
              <th scope="col" className="bg-accent-soft/60 px-5 py-4 font-bold text-accent">
                {columns[0]}
              </th>
              <th scope="col" className="px-5 py-4 font-bold">
                {columns[1]}
              </th>
            </tr>
          </thead>
          <tbody aria-live="polite">
            {visible.map((row, i) => (
              <Reveal as="tr" key={row.label} delay={Math.min(i, 8) * 50} className="border-t border-border">
                <th scope="row" className="px-5 py-3.5 text-sm font-medium">
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn('size-1.5 shrink-0 rounded-full')}
                      style={{ backgroundColor: score.find((s) => s.id === kind(row)).color }}
                    />
                    {row.label}
                  </span>
                </th>
                <td className="bg-accent-soft/30 px-5 py-3.5">
                  <Value value={row.us} />
                </td>
                <td className="px-5 py-3.5 text-muted">
                  <Value value={row.them} />
                </td>
              </Reveal>
            ))}
          </tbody>
        </table>
      </div>
      {onlyDiff && (
        <p className="mt-3 text-sm text-muted">
          Showing {visible.length} of {rows.length} rows. Hidden: {rows.length - visible.length} where both offer it.
        </p>
      )}
    </div>
  )
}
