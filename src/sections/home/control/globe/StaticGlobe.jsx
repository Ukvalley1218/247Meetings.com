import { CITIES, HOME, VIEW, arcPoints, landDots, project, toView } from './geo'
import { fill, useHomeText } from '@/content/i18n/home'
import { DOT_CLASS, LABEL_CLASS } from './labels'
import { useGlobePalette } from './palette'

/**
 * Static SVG globe: shown before three.js loads, without JS, under reduced motion and without WebGL.
 * Uses the same land mask, view and arcs as the live globe, so the swap is seamless.
 * Everything here is computed once at module load (pure math, SSR-safe).
 */
const SIZE = 400
const C = SIZE / 2
const R = SIZE * VIEW.radius
const px = (v) => Math.round((C + v * R) * 10) / 10
const py = (v) => Math.round((C - v * R) * 10) / 10

const visible = ([x, y, z]) => z > 0 || x * x + y * y > 1

/** Dots grouped into a few brightness bands, each drawn as one path of zero-length round caps. */
const dotBands = (() => {
  const bands = ['', '', '']
  for (const [lat, lon] of landDots(5200)) {
    const [x, y, z] = project(lat, lon, 1)
    if (z <= 0.04) continue
    const band = z > 0.55 ? 2 : z > 0.25 ? 1 : 0
    bands[band] += `M${px(x)} ${py(y)}h0`
  }
  return bands
})()

function linePath(points) {
  let d = ''
  let pen = false
  for (const p of points) {
    if (!visible(p) || (p[2] <= 0 && Math.hypot(p[0], p[1]) <= 1.002)) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'}${px(p[0])} ${py(p[1])}`
    pen = true
  }
  return d
}

const graticule = (() => {
  let d = ''
  for (let lat = -60; lat <= 60; lat += 30) {
    const pts = []
    for (let lon = -180; lon <= 180; lon += 4) pts.push(project(lat, lon, 1))
    d += linePath(pts.map((p) => (p[2] > 0 ? p : [0, 0, -1])))
  }
  for (let lon = -180; lon < 180; lon += 30) {
    const pts = []
    for (let lat = -88; lat <= 88; lat += 4) pts.push(project(lat, lon, 1))
    d += linePath(pts.map((p) => (p[2] > 0 ? p : [0, 0, -1])))
  }
  return d
})()

const byName = Object.fromEntries(CITIES.map((c) => [c.name, c]))
const ARCS = [
  { to: 'New York', tone: 'sent' },
  { to: 'São Paulo', tone: 'booked' },
  { to: 'Lagos', tone: 'sent' },
  { to: 'Berlin', tone: 'reply' },
  { to: 'Toronto', tone: 'sent' },
  { to: 'Nairobi', tone: 'sent' },
].map((a) => {
  const city = byName[a.to]
  const [x, y] = project(city.lat, city.lon, 1)
  return { ...a, d: linePath(arcPoints(HOME, city, 48).map(toView)), x: px(x), y: py(y) }
})

/** `label`: which text in `globe.labels` of the home text. */
const LABELS = [
  { city: 'New York', label: 'sent', tone: 'sent', side: 'left' },
  { city: 'Berlin', label: 'replied', tone: 'reply', side: 'right' },
  { city: 'São Paulo', label: 'booked', tone: 'booked', side: 'left' },
].map((l) => {
  const c = byName[l.city]
  const [x, y] = project(c.lat, c.lon, 1)
  return { ...l, left: (px(x) / SIZE) * 100, top: (py(y) / SIZE) * 100 }
})

const home = (() => {
  const [x, y] = project(HOME.lat, HOME.lon, 1)
  return { x: px(x), y: py(y) }
})()

export default function StaticGlobe({ className }) {
  const P = useGlobePalette()
  const { globe: text } = useHomeText()
  return (
    <div className={className}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full" focusable="false">
        <defs>
          <radialGradient id="sg-body" cx="38%" cy="32%" r="75%">
            <stop offset="0" stopColor={P.stops[0]} />
            <stop offset="0.65" stopColor={P.stops[1]} />
            <stop offset="1" stopColor={P.stops[2]} />
          </radialGradient>
        </defs>
        <circle cx={C} cy={C} r={R} fill="url(#sg-body)" />
        <path d={graticule} fill="none" stroke={P.grat} strokeOpacity="0.14" strokeWidth="0.6" />
        <path d={dotBands[0]} stroke={P.bands[0]} strokeOpacity="0.4" strokeWidth="2.2" strokeLinecap="round" />
        <path d={dotBands[1]} stroke={P.bands[1]} strokeOpacity="0.6" strokeWidth="2.2" strokeLinecap="round" />
        <path d={dotBands[2]} stroke={P.bands[2]} strokeOpacity="0.85" strokeWidth="2.2" strokeLinecap="round" />
        {/* Indigo rim: stacked strokes fake a fresnel glow without a gradient */}
        <g fill="none" stroke={P.grat}>
          <circle cx={C} cy={C} r={R - 9} strokeWidth="18" strokeOpacity="0.05" />
          <circle cx={C} cy={C} r={R - 4} strokeWidth="8" strokeOpacity="0.1" />
          <circle cx={C} cy={C} r={R - 1.2} strokeWidth="2.4" strokeOpacity="0.35" />
          <circle cx={C} cy={C} r={R} stroke={P.rimStroke} strokeWidth="1" strokeOpacity="0.8" />
          <circle cx={C} cy={C} r={R + 5} strokeWidth="10" strokeOpacity="0.06" />
        </g>
        {ARCS.map((a) => (
          <g key={a.to}>
            <path d={a.d} fill="none" stroke={P.tones.sent} strokeOpacity="0.85" strokeWidth="1.4" strokeLinecap="round" />
            {a.tone !== 'sent' && (
              <path d={a.d} fill="none" stroke={P.tones[a.tone]} strokeWidth="1.6" strokeDasharray="2 7" strokeLinecap="round" />
            )}
            <circle cx={a.x} cy={a.y} r="6" fill={P.tones[a.tone]} fillOpacity="0.18" />
            <circle cx={a.x} cy={a.y} r="2.4" fill={P.tones[a.tone]} />
          </g>
        ))}
        <circle cx={home.x} cy={home.y} r="7" fill="none" stroke={P.marker} strokeOpacity="0.6" />
        <circle cx={home.x} cy={home.y} r="2.6" fill={P.marker} />
      </svg>
      {LABELS.map((l) => (
        <span
          key={l.city}
          className={LABEL_CLASS}
          style={{
            left: `${l.left}%`,
            top: `${l.top}%`,
            transform: l.side === 'left' ? 'translate(calc(-100% - 10px), -130%)' : 'translate(10px, -130%)',
          }}
        >
          <span className={DOT_CLASS} style={{ backgroundColor: P.tones[l.tone] }} />
          {fill(text.labels[l.label], { city: l.city, time: '09:42' })}
        </span>
      ))}
    </div>
  )
}
