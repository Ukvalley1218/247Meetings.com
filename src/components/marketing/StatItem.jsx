import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'

/**
 * Big number that counts up when it scrolls into view. Screen readers get the final value.
 * The number always fits its own box: the wrapper is a size container and the font size is
 * capped by the box width divided by the number of characters (wide display font), so short
 * values ("9") stay large and long ones ("24h + 1h") shrink just enough.
 */
export default function StatItem({ value, label }) {
  const [ref, inView] = useInView()
  const display = useCountUp(value, inView)
  const chars = Math.max(2, String(value).length)

  return (
    <div ref={ref} className="@container">
      <p
        className="whitespace-nowrap leading-none font-semibold tabular-nums"
        style={{ fontSize: `min(4.25rem, ${(118 / chars).toFixed(1)}cqw)` }}
      >
        <span aria-hidden="true">{display}</span>
        <span className="sr-only">{value}</span>
      </p>
      <p className="mt-4 max-w-[16rem] text-pretty text-muted">{label}</p>
    </div>
  )
}
