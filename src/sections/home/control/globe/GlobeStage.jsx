import { useEffect, useRef, useState } from 'react'
import { useHomeText } from '@/content/i18n/home'
import { whenIntroDone } from '@/lib/intro'
import { cn } from '@/lib/cn'
import StaticGlobe from './StaticGlobe'
import { useGlobePalette } from './palette'

const SIZE = 400
const C = SIZE / 2
const RING = 172

const polar = (deg, r) => {
  const a = ((deg - 90) * Math.PI) / 180
  return [Math.round((C + r * Math.cos(a)) * 10) / 10, Math.round((C + r * Math.sin(a)) * 10) / 10]
}

const TICKS = Array.from({ length: 96 }, (_, i) => {
  const deg = i * 3.75
  const hour = i % 4 === 0
  const major = i % 24 === 0
  const [x1, y1] = polar(deg, RING + 3)
  const [x2, y2] = polar(deg, RING + (major ? 13 : hour ? 8 : 5))
  return { x1, y1, x2, y2, major, hour }
})
const HOURS = ['00', '06', '12', '18'].map((h, i) => {
  const [x, y] = polar(i * 90, RING + 23)
  return { h, x, y }
})
/** 09:42 on a 24-hour dial. */
const SEND_DEG = ((9 + 42 / 60) / 24) * 360
const SEND_A = polar(SEND_DEG, RING - 4)
const SEND_B = polar(SEND_DEG, RING + 15)
const SEND_TXT = polar(SEND_DEG, RING + 30)
const [sweepX, sweepY] = polar(0, RING)
const [sweepX2, sweepY2] = polar(-40, RING)

/** The 24-hour bezel around the globe: hour ticks, 00/06/12/18, and the 09:42 send mark. */
function Bezel() {
  const P = useGlobePalette()
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full overflow-visible" focusable="false">
      <defs>
        <linearGradient id="gs-sweep" x1={sweepX2} y1={sweepY2} x2={sweepX} y2={sweepY} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={P.sweep} stopOpacity="0" />
          <stop offset="1" stopColor={P.sweep} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <circle cx={C} cy={C} r={RING} fill="none" stroke={P.ring} strokeWidth="1" />
      <circle cx={C} cy={C} r={RING - 10} fill="none" stroke={P.ringDot} strokeWidth="1" strokeDasharray="1 5" />
      {TICKS.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={t.major ? P.clock : t.hour ? P.tickHour : P.tickMinor}
          strokeWidth={t.major ? 1.4 : 1}
        />
      ))}
      {HOURS.map(({ h, x, y }) => (
        <text
          key={h}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="central"
          className="font-display tabular-nums"
          fontSize="11"
          fontWeight="600"
          fill={P.hour}
        >
          {h}
        </text>
      ))}
      <line x1={SEND_A[0]} y1={SEND_A[1]} x2={SEND_B[0]} y2={SEND_B[1]} stroke={P.tones.sent} strokeWidth="2" strokeLinecap="round" />
      <circle cx={SEND_B[0]} cy={SEND_B[1]} r="3" fill={P.tones.sent} />
      <text
        x={SEND_TXT[0]}
        y={SEND_TXT[1]}
        textAnchor="middle"
        dominantBaseline="central"
        className="font-display tabular-nums"
        fontSize="11"
        fontWeight="700"
        fill={P.clock}
      >
        09:42
      </text>
      {/* Sweep hand: one lap a minute (static under reduced motion) */}
      <g className="motion-safe:animate-[spin_60s_linear_infinite]" style={{ transformOrigin: `${C}px ${C}px` }}>
        <path
          d={`M${sweepX2} ${sweepY2}A${RING} ${RING} 0 0 1 ${sweepX} ${sweepY}`}
          fill="none"
          stroke="url(#gs-sweep)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx={sweepX} cy={sweepY} r="2.5" fill={P.marker} />
      </g>
    </svg>
  )
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

/**
 * The globe visual. Renders the static SVG globe on the server and first paint; after the browser
 * is idle (and only if motion is allowed and WebGL works) it lazy-loads three.js and crossfades
 * to the live globe. Decorative: hidden from assistive tech.
 */
export default function GlobeStage({ className }) {
  const palette = useGlobePalette()
  const hostRef = useRef(null)
  const overlayRef = useRef(null)
  const [live, setLive] = useState(false)
  // The live globe reads its label text through this ref, so it follows the current language.
  const text = useHomeText()
  const textRef = useRef(text)
  useEffect(() => {
    textRef.current = text
  }, [text])

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return undefined

    let cancelled = false
    let globe = null
    const start = async () => {
      if (cancelled || !hasWebGL()) return
      try {
        const [THREE, { createGlobe }] = await Promise.all([import('three'), import('./scene')])
        if (cancelled || !hostRef.current || !overlayRef.current) return
        globe = createGlobe(THREE, {
          host: hostRef.current,
          overlay: overlayRef.current,
          text: () => textRef.current,
          palette,
          onReady: () => !cancelled && setLive(true),
        })
      } catch {
        globe?.dispose()
        globe = null
        setLive(false)
      }
    }

    // Wait for the intro film to finish so loading three.js never makes it stutter.
    let idle
    const cancelWait = whenIntroDone(() => {
      idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 700)
    })

    const onMotion = () => {
      if (!motion.matches) return
      globe?.dispose()
      globe = null
      setLive(false)
    }
    motion.addEventListener?.('change', onMotion)

    return () => {
      cancelled = true
      cancelWait()
      if (idle !== undefined) {
        if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
        else window.clearTimeout(idle)
      }
      motion.removeEventListener?.('change', onMotion)
      globe?.dispose()
    }
  }, [palette])

  return (
    <div aria-hidden="true" className={cn('relative aspect-square w-full select-none', className)}>
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(255,178,36,0.22),rgba(255,178,36,0.06)_70%,transparent)] blur-2xl" />
      <StaticGlobe
        className={cn('absolute inset-0 transition-opacity duration-700 ease-[var(--ease)]', live && 'opacity-0')}
      />
      <div
        ref={hostRef}
        className={cn('absolute inset-0 opacity-0 transition-opacity duration-1000 ease-[var(--ease)]', live && 'opacity-100')}
      />
      <div ref={overlayRef} className="pointer-events-none absolute inset-0" />
      <Bezel />
    </div>
  )
}
