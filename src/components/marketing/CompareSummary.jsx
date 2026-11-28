import { ArrowRight, Scale } from 'lucide-react'

/**
 * "The short version" card for compare heroes.
 * `summary`: { them: { label, points }, us: { label, points }, verdict }
 */
export default function CompareSummary({ summary }) {
  return (
    <figure className="relative rounded-[20px] border border-border bg-surface/90 p-6 shadow-pop backdrop-blur sm:p-8">
      <p className="flex items-center gap-2 text-sm font-semibold text-accent">
        <Scale aria-hidden="true" className="size-4" />
        The short version
      </p>
      <div className="mt-6 space-y-6">
        {[summary.them, summary.us].map((side, i) => (
          <div key={side.label}>
            <p className="font-bold">{side.label}</p>
            <ul className="mt-2 space-y-1.5">
              {side.points.map((point) => (
                <li key={point} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <ArrowRight aria-hidden="true" className={i === 1 ? 'mt-1 size-3.5 shrink-0 text-accent' : 'mt-1 size-3.5 shrink-0 text-faint'} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 rounded-lg bg-accent-soft px-4 py-3 text-sm font-medium text-accent">{summary.verdict}</p>
    </figure>
  )
}
