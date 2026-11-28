import { useState } from 'react'
import { CircleCheck, CirclePause, Mail, RotateCcw, TriangleAlert } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { fill, useHomeText } from '@/content/i18n/home'
import { cn } from '@/lib/cn'
import PlayPause from './sim/PlayPause'
import { seeded, useSimVisibility, useTicker } from './sim/useSim'

/** Example limits, the same ones the domain health panel shows ("Auto-brake at 3%" / "0.1%"). */
const BOUNCE_LIMIT = 3
const COMPLAINT_LIMIT = 0.1
const POINTS = 40
const TAIL = 14
const TICK_MS = 600

const sendsAt = (n) => 26 + seeded(n) * 16
const initialSeries = () => Array.from({ length: POINTS }, (_, i) => sendsAt(i))
const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })

/** Auto-brake simulator: push bounce or complaint rates over the limit and watch sending pause. */
export default function AutoBrake() {
  const { autoBrake: text } = useHomeText()
  const [bounce, setBounce] = useState(1.2)
  const [complaint, setComplaint] = useState(0.02)
  const [braked, setBraked] = useState(false)
  const [series, setSeries] = useState(initialSeries)
  const [tickN, setTickN] = useState(POINTS)
  const [log, setLog] = useState([])
  const [paused, setPaused] = useState(false)
  const { ref, onScreen, reduced } = useSimVisibility()
  const running = onScreen && !reduced && !paused

  const isOver = (b, c) => b >= BOUNCE_LIMIT || c >= COMPLAINT_LIMIT
  const over = isOver(bounce, complaint)
  const status = !braked ? 'normal' : over ? 'paused' : 'recovered'

  /** Log entries keep a key into `text.log` (plus values), so they show in the current language. */
  const addLog = (entries) =>
    setLog((l) => [...entries.map((e, i) => ({ ...e, id: `${Date.now()}-${l.length + i}`, time: now() })), ...l].slice(0, 6))

  const flattenTail = (flat) =>
    setSeries((s) => s.map((v, i) => (i >= s.length - TAIL ? (flat ? 0 : sendsAt(tickN + i)) : v)))

  const update = (b, c) => {
    const wasOver = isOver(bounce, complaint)
    const nowOver = isOver(b, c)
    setBounce(b)
    setComplaint(c)
    if (nowOver && !braked) {
      const cause =
        b >= BOUNCE_LIMIT
          ? { key: 'bounceCause', vars: { value: b.toFixed(1), limit: BOUNCE_LIMIT } }
          : { key: 'complaintCause', vars: { value: c.toFixed(2), limit: COMPLAINT_LIMIT } }
      setBraked(true)
      if (!running) flattenTail(true)
      addLog([
        { key: 'paused', tone: 'warn' },
        { ...cause, tone: 'danger' },
      ])
    } else if (braked && wasOver && !nowOver) {
      addLog([{ key: 'backUnder', tone: 'neutral' }])
    }
  }

  const release = () => {
    setBraked(false)
    if (!running) flattenTail(false)
    addLog([{ key: 'released', tone: 'ok' }])
  }

  useTicker(
    () => {
      setSeries((s) => [...s.slice(1), braked ? 0 : sendsAt(tickN)])
      setTickN((n) => n + 1)
    },
    TICK_MS,
    running,
  )

  // Graph geometry
  const W = 300
  const H = 96
  const y = (v) => H - 8 - v * 1.7
  const pts = series.map((v, i) => `${((i / (POINTS - 1)) * W).toFixed(1)},${y(v).toFixed(1)}`)
  const line = `M ${pts.join(' L ')}`
  const area = `${line} L ${W},${H} L 0,${H} Z`
  const stroke = braked ? 'var(--warn)' : 'var(--stage-reply)'
  const current = Math.round(series[series.length - 1])

  const statusUi = {
    normal: { icon: CircleCheck, cls: 'border-ok/40 bg-ok-soft text-ok-text', ...text.status.normal },
    paused: { icon: CirclePause, cls: 'border-warn/50 bg-warn-soft text-warn-text', ...text.status.paused },
    recovered: { icon: TriangleAlert, cls: 'border-warn/50 bg-warn-soft text-warn-text', ...text.status.recovered },
  }[status]

  return (
    <div ref={ref} className="glass relative w-full max-w-[560px] rounded-[24px] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-lg font-bold tracking-[-0.02em] text-fg">{text.title}</p>
        <div className="flex items-center gap-2">
          <Badge>{text.example}</Badge>
          {!reduced && (
            <PlayPause paused={paused} onToggle={() => setPaused((p) => !p)} playText={text.play} pauseText={text.pause} />
          )}
        </div>
      </div>

      {/* Mailbox + graph */}
      <div className="cr-grid mt-4 rounded-2xl border border-border bg-bg/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="flex min-w-0 items-center gap-2 text-muted">
            <Mail aria-hidden="true" className="size-4 shrink-0" />
            <span className="truncate">alex@yourcompany.com</span>
          </p>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold',
              braked ? 'bg-warn-soft text-warn-text' : 'bg-ok-soft text-ok-text',
            )}
          >
            {braked ? <CirclePause aria-hidden="true" className="size-3.5" /> : <CircleCheck aria-hidden="true" className="size-3.5" />}
            {braked ? text.paused : text.sending}
          </span>
        </div>
        <div className="mt-3 flex items-end justify-between gap-2">
          <p className="text-xs text-faint">{text.sendsPerMinute}</p>
          <p className="font-display text-2xl font-bold text-fg tabular-nums">{current}</p>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="mt-1 block h-24 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="brake-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={stroke} stopOpacity="0.35" />
              <stop offset="100%" stopColor={stroke} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#brake-area)" />
          <path d={line} fill="none" stroke={stroke} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-5">
        <RateSlider
          id="ab-bounce"
          label={text.bounceRate}
          value={bounce}
          max={6}
          step={0.1}
          decimals={1}
          limit={BOUNCE_LIMIT}
          onChange={(v) => update(v, complaint)}
          text={text}
        />
        <RateSlider
          id="ab-complaint"
          label={text.complaintRate}
          value={complaint}
          max={0.3}
          step={0.01}
          decimals={2}
          limit={COMPLAINT_LIMIT}
          onChange={(v) => update(bounce, v)}
          text={text}
        />
      </div>

      {/* Status (live) */}
      <div aria-live="polite" aria-atomic="true" className="mt-5">
        <div className={cn('flex gap-3 rounded-2xl border p-3.5 transition-colors duration-500', statusUi.cls)}>
          <statusUi.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-bold">{statusUi.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted">{statusUi.text}</p>
          </div>
        </div>
      </div>
      {status === 'recovered' && (
        <button
          type="button"
          onClick={release}
          className="mt-3 inline-flex h-9 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-2"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {text.release}
        </button>
      )}

      {/* Incident timeline */}
      <div className="mt-5">
        <p className="text-xs font-semibold text-muted">{text.timeline}</p>
        <ol className="mt-2 grid min-h-[72px] content-start gap-1.5">
          {log.length === 0 && (
            <li className="text-xs text-faint">{text.noIncidents}</li>
          )}
          {log.slice(0, 4).map((e) => (
            <li
              key={e.id}
              className="flex gap-2.5 text-xs leading-relaxed transition-[opacity,transform] duration-500 starting:-translate-y-1 starting:opacity-0"
            >
              <span className="shrink-0 font-semibold text-fg tabular-nums">{e.time}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'mt-1.5 size-1.5 shrink-0 rounded-full',
                  { warn: 'bg-warn', danger: 'bg-danger', ok: 'bg-ok', neutral: 'bg-faint' }[e.tone],
                )}
              />
              <span className="text-muted">{fill(text.log[e.key], e.vars)}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function RateSlider({ id, label, value, max, step, decimals, limit, onChange, text }) {
  const over = value >= limit
  const shown = `${value.toFixed(decimals)}%`
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-fg">
          {label}
        </label>
        <p className={cn('text-sm font-bold tabular-nums', over ? 'text-warn-text' : 'text-fg')}>
          {shown}
          <span className="ml-1.5 text-xs font-semibold">{over ? text.overLimit : text.underLimit}</span>
        </p>
      </div>
      <div className="relative mt-2">
        <input
          id={id}
          type="range"
          min={0}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-valuetext={fill(over ? text.valueOver : text.valueUnder, { value: value.toFixed(decimals), limit })}
          className={cn('block h-6 w-full cursor-pointer', over ? 'accent-warn' : 'accent-accent')}
        />
        <div aria-hidden="true" className="pointer-events-none relative mt-1 h-4 text-[11px] text-faint">
          <span className="absolute left-0">0%</span>
          <span
            className="absolute -translate-x-1/2 whitespace-nowrap text-warn-text"
            style={{ left: `${(limit / max) * 100}%` }}
          >
            {fill(text.limit, { limit })}
          </span>
          <span className="absolute right-0">{max}%</span>
        </div>
      </div>
    </div>
  )
}
