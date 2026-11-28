import { forwardRef } from 'react'

const R = 44
const C = 50

function polar(hour, r) {
  const a = (hour / 24) * Math.PI * 2 - Math.PI / 2
  return [C + r * Math.cos(a), C + r * Math.sin(a)]
}

function arc(fromHour, toHour, r) {
  const [x1, y1] = polar(fromHour, r)
  const [x2, y2] = polar(toHour, r)
  const large = toHour - fromHour > 12 ? 1 : 0
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`
}

/**
 * A 24-hour dial: 00 at the top, the 09:00–17:00 sending window as a bright arc, and a hand.
 * Pass `minutes` for a static dial, or forward a ref to the hand to turn it from GSAP.
 * Decorative: the time it shows is always written out as text next to it.
 */
const DayDial = forwardRef(function DayDial({ minutes = 0, className, tone = 'var(--stage-email)' }, handRef) {
  const angle = ((minutes % 1440) / 1440) * 360
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <circle cx={C} cy={C} r={R} fill="none" stroke="var(--border-strong)" strokeWidth="1" />
      <path d={arc(9, 17, R)} fill="none" stroke="var(--stage-email)" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      {Array.from({ length: 24 }, (_, h) => {
        const [x1, y1] = polar(h, h % 6 === 0 ? 34 : 38)
        const [x2, y2] = polar(h, 41)
        return <line key={h} x1={x1} y1={y1} x2={x2} y2={y2} stroke={h % 6 === 0 ? 'var(--muted)' : 'var(--border-strong)'} strokeWidth={h % 6 === 0 ? 1.6 : 1} />
      })}
      <g ref={handRef} style={{ transform: `rotate(${angle}deg)`, transformOrigin: '50px 50px' }}>
        <line x1={C} y1={C} x2={C} y2={14} stroke={tone} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx={C} cy={14} r="3" fill={tone} />
      </g>
      <circle cx={C} cy={C} r="3.2" fill="var(--bg)" stroke="var(--muted)" strokeWidth="1.4" />
    </svg>
  )
})

export default DayDial
