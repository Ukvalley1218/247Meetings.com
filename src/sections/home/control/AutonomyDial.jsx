import { useState } from 'react'
import { CheckCheck, Send, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/marketing/SectionHeading'
import Badge from '@/components/ui/Badge'
import { fill, useHomeText } from '@/content/i18n/home'
import { cn } from '@/lib/cn'
import PlayPause from './sim/PlayPause'
import { EMAIL_STREAM, KINDS, routeFor, staticBatch } from './sim/autonomyData'
import { useSimVisibility, useTicker } from './sim/useSim'

const DEFAULT_LEVEL = 2
const TICK_MS = 850
const LEVELS = [1, 2, 3, 4]

function freshSim(level, serial = 0) {
  return { ...staticBatch(level), flights: [], tick: 0, serial }
}

function summary(text, level) {
  const { waiting, handoffs, sent } = staticBatch(level)
  return fill(text.summary, { total: EMAIL_STREAM.length, waiting: waiting.length, handoffs: handoffs.length, sent })
}

/** Autonomy dial: pick Level 1 to 4 and watch which example emails stop for approval. */
export default function AutonomyDial() {
  const { autonomyDial: text } = useHomeText()
  const [level, setLevel] = useState(DEFAULT_LEVEL)
  const [sim, setSim] = useState(() => freshSim(DEFAULT_LEVEL))
  const [paused, setPaused] = useState(false)
  const { ref, onScreen, reduced } = useSimVisibility()
  const running = onScreen && !reduced && !paused

  const changeLevel = (next) => {
    setLevel(next)
    setSim((s) => freshSim(next, s.serial))
  }

  useTicker(
    () =>
      setSim((s) => {
        let { waiting, handoffs, sent, serial } = s
        const flights = []
        for (const f of s.flights) {
          if (f.phase < 2) {
            flights.push({ ...f, phase: f.phase + 1 })
            continue
          }
          const item = { uid: f.uid, idx: f.idx }
          if (f.route === 'approval') waiting = [...waiting, item]
          else if (f.route === 'handoff') handoffs = [...handoffs, item]
          else sent += 1
        }
        if (s.tick % 2 === 0) {
          const idx = serial % EMAIL_STREAM.length
          flights.push({ uid: `f${serial}`, idx, phase: 0, route: routeFor(level, EMAIL_STREAM[idx]) })
          serial += 1
        }
        return { waiting, handoffs, sent, serial, flights, tick: s.tick + 1 }
      }),
    TICK_MS,
    running,
  )

  const approveAll = () => setSim((s) => ({ ...s, sent: s.sent + s.waiting.length, waiting: [] }))

  const current = text.levels[level - 1]
  const recentWaiting = sim.waiting.slice(-3).reverse()
  const recentHandoffs = sim.handoffs.slice(-2).reverse()

  return (
    <section id="autonomy" className="relative py-14 lg:py-24">
      <Container>
        <SectionHeading eyebrow={text.eyebrow} title={text.title} description={text.description} />

        <div
          ref={ref}
          className="glass cr-grid mt-10 grid gap-8 rounded-[28px] p-5 sm:p-8 lg:mt-14 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-10 lg:p-10"
        >
          {/* ---- Control ---- */}
          <div>
            <Dial level={level} onPick={changeLevel} />
            <fieldset className="mt-4">
              <legend className="text-sm font-semibold text-fg">{text.legend}</legend>
              <div className="mt-2.5 grid grid-cols-4 gap-1 rounded-full border border-border-strong bg-bg/70 p-1">
                {LEVELS.map((n) => (
                  <label key={n} className="relative block">
                    <input
                      type="radio"
                      name="autonomy-level"
                      value={n}
                      checked={level === n}
                      onChange={() => changeLevel(n)}
                      className="peer sr-only"
                    />
                    <span className="block cursor-pointer rounded-full py-2 text-center text-sm font-semibold text-muted tabular-nums transition-colors duration-300 hover:text-fg peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                      <span className="sm:hidden">{fill(text.levelShort, { n })}</span>
                      <span className="hidden sm:inline">{fill(text.level, { n })}</span>
                      <span className="sr-only">: {text.levels[n - 1].title}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div aria-live="polite" aria-atomic="true" className="mt-6 min-h-[196px]">
              <p className="font-display text-xl font-bold tracking-[-0.02em] text-fg">
                {fill(text.levelHeading, { n: level, title: current.title })}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{current.text}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-border bg-bg/50 p-3">
                  <dt className="text-xs text-faint">{text.youReview}</dt>
                  <dd className="mt-1 font-semibold text-fg">{current.review}</dd>
                </div>
                <div className="rounded-xl border border-border bg-bg/50 p-3">
                  <dt className="text-xs text-faint">{text.novaAlone}</dt>
                  <dd className="mt-1 font-semibold text-fg">{current.alone}</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-faint">{summary(text, level)}</p>
            </div>
          </div>

          {/* ---- Simulation ---- */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Counter tone="warn" label={text.counters.waiting} value={sim.waiting.length} />
                <Counter tone="ok" label={text.counters.sent} value={sim.sent} />
                <Counter tone="neutral" label={text.counters.handoffs} value={sim.handoffs.length} />
              </div>
              <div className="flex items-center gap-2">
                <Badge>{text.example}</Badge>
                {!reduced && (
                  <PlayPause paused={paused} onToggle={() => setPaused((p) => !p)} playText={text.play} pauseText={text.pause} />
                )}
              </div>
            </div>

            {/* Track: Nova → approval check → Sent */}
            <div aria-hidden="true" className="mt-6 flex items-center gap-2 sm:gap-3">
              <Node icon={Sparkles} label={text.track.nova} className="text-accent" />
              <div className="relative h-[92px] flex-1 [--cw:112px] sm:[--cw:152px]">
                <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[linear-gradient(90deg,var(--accent-line),var(--border-strong)_50%,var(--ok))]" />
                <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-warn/60" />
                <span className="absolute -top-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap text-[11px] text-warn-text">
                  <ShieldCheck className="size-3" /> {text.track.check}
                </span>
                {sim.flights.map((f) => (
                  <FlightCard key={f.uid} flight={f} text={text} />
                ))}
              </div>
              <Node icon={Send} label={text.track.sent} className="text-ok-text" />
            </div>

            {/* Lanes */}
            <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <div className="rounded-2xl border border-warn/40 bg-warn-soft/40 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-warn-text">{text.waitingLane}</p>
                  <button
                    type="button"
                    onClick={approveAll}
                    disabled={sim.waiting.length === 0}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-warn/50 px-3 text-xs font-semibold text-warn-text transition-colors hover:bg-warn-soft disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <CheckCheck aria-hidden="true" className="size-3.5" />
                    {text.approveAll}
                  </button>
                </div>
                <ul className="mt-3 grid min-h-[112px] content-start gap-1.5">
                  {recentWaiting.map((item) => (
                    <TrayChip key={item.uid} idx={item.idx} text={text} />
                  ))}
                  {sim.waiting.length === 0 && (
                    <li className="text-xs text-faint">{text.nothingWaiting}</li>
                  )}
                </ul>
                {sim.waiting.length > 3 && (
                  <p className="mt-2 text-xs text-faint tabular-nums">{fill(text.more, { n: sim.waiting.length - 3 })}</p>
                )}
              </div>
              <div className="rounded-2xl border border-border-strong bg-bg/40 p-3.5">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-fg">
                  <UserRound aria-hidden="true" className="size-4 text-danger-text" />
                  {text.handoffLane}
                </p>
                <ul className="mt-3 grid min-h-[60px] content-start gap-1.5">
                  {recentHandoffs.map((item) => (
                    <TrayChip key={item.uid} idx={item.idx} text={text} />
                  ))}
                </ul>
                <p className="mt-2 text-xs leading-relaxed text-faint">
                  {text.handoffNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Counter({ tone, label, value }) {
  const tones = {
    warn: 'bg-warn-soft text-warn-text',
    ok: 'bg-ok-soft text-ok-text',
    neutral: 'bg-surface-2 text-muted',
  }
  return (
    <p className={cn('inline-flex items-baseline gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold', tones[tone])}>
      {label}:<span className="text-sm font-bold tabular-nums">{value}</span>
    </p>
  )
}

function Node({ icon: Icon, label, className }) {
  return (
    <div className="flex w-11 shrink-0 flex-col items-center gap-1.5 sm:w-14">
      <span
        className={cn(
          'grid size-11 place-items-center rounded-full border border-border-strong bg-surface-2 shadow-[0_0_24px_-6px_currentColor] sm:size-12',
          className,
        )}
      >
        <Icon className="size-5" />
      </span>
      <span className="text-xs font-semibold text-muted">{label}</span>
    </div>
  )
}

function FlightCard({ flight, text }) {
  const card = EMAIL_STREAM[flight.idx]
  const kind = KINDS[card.kind]
  const stops = flight.route !== 'sent'
  const x = flight.phase === 0 ? 0 : flight.phase === 1 ? 0.5 : stops ? 0.5 : 1
  const dropped = flight.phase === 2 && stops
  return (
    <div
      className="absolute top-1/2 w-[var(--cw)] rounded-xl border border-border-strong bg-surface p-2 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)] transition-[left,transform,opacity] duration-700 ease-[var(--ease)] starting:scale-90 starting:opacity-0"
      style={{
        left: `calc((100% - var(--cw)) * ${x})`,
        transform: `translateY(-50%) ${dropped ? 'translateY(70px) scale(0.85)' : ''}`,
        opacity: dropped ? 0 : 1,
        borderLeft: `3px solid ${kind.color}`,
      }}
    >
      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-fg">
        <kind.icon className="size-3 shrink-0" style={{ color: kind.color }} />
        {text.kinds[card.kind]}
      </p>
      <p className="mt-0.5 truncate text-[11px] text-muted">{text.subjects[flight.idx]}</p>
      <p
        className={cn(
          'mt-1 text-[10px] font-semibold transition-opacity duration-300',
          flight.phase === 0 ? 'opacity-0' : 'opacity-100',
          stops ? 'text-warn-text' : 'text-ok-text',
        )}
      >
        {text.routes[flight.route]}
      </p>
    </div>
  )
}

function TrayChip({ idx, text }) {
  const card = EMAIL_STREAM[idx]
  const kind = KINDS[card.kind]
  return (
    <li
      className="flex min-w-0 items-center gap-2 rounded-lg border border-border bg-surface/80 px-2.5 py-1.5 text-xs transition-[opacity,transform] duration-500 starting:translate-y-1 starting:opacity-0"
      style={{ borderLeft: `3px solid ${kind.color}` }}
    >
      <kind.icon aria-hidden="true" className="size-3.5 shrink-0" style={{ color: kind.color }} />
      <span className="shrink-0 font-semibold text-fg">{text.kinds[card.kind]}</span>
      <span className="min-w-0 truncate text-muted">{text.subjects[idx]}</span>
      {card.kind !== 'handoff' && (
        <span className="ml-auto shrink-0 text-[10px] text-faint">{card.template ? text.approvedTemplate : text.newTemplate}</span>
      )}
    </li>
  )
}

/** Semicircle dial whose needle points at the current level. Decorative: the radios below are the control. */
function Dial({ level, onPick }) {
  const cx = 120
  const cy = 122
  const r = 92
  const point = (deg, radius = r) => {
    const a = (deg * Math.PI) / 180
    return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)]
  }
  const arc = (from, to) => {
    const [x1, y1] = point(from)
    const [x2, y2] = point(to)
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`
  }
  const needle = -67.5 + 45 * (level - 1)
  return (
    <svg viewBox="0 0 240 140" className="mx-auto block w-full max-w-[300px]" aria-hidden="true">
      <defs>
        <radialGradient id="dial-glow" cx="50%" cy="100%" r="70%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={`M ${cx - r - 14} ${cy} A ${r + 14} ${r + 14} 0 0 1 ${cx + r + 14} ${cy} Z`} fill="url(#dial-glow)" />
      {[0, 1, 2, 3].map((i) => {
        const from = 180 + 45 * i + 2.5
        const to = 180 + 45 * (i + 1) - 2.5
        const on = i < level
        const [lx, ly] = point(180 + 45 * i + 22.5, r + 16)
        return (
          <g key={i} className="cursor-pointer" onClick={() => onPick(i + 1)}>
            <path
              d={arc(from, to)}
              fill="none"
              stroke={on ? (i === 3 ? 'var(--ok)' : 'var(--accent)') : 'var(--border-strong)'}
              strokeWidth="10"
              strokeLinecap="round"
              style={{ transition: 'stroke 0.5s var(--ease)' }}
            />
            <text x={lx} y={ly + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={i + 1 === level ? 'var(--text)' : 'var(--faint)'}>
              {i + 1}
            </text>
          </g>
        )
      })}
      {Array.from({ length: 19 }, (_, i) => {
        const [x1, y1] = point(180 + i * 10, r - 12)
        const [x2, y2] = point(180 + i * 10, r - (i % 2 ? 16 : 20))
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--border-strong)" strokeWidth="1" />
      })}
      <g style={{ transform: `rotate(${needle}deg)`, transformOrigin: `${cx}px ${cy}px`, transition: 'transform 0.7s var(--ease)' }}>
        <line x1={cx} y1={cy} x2={cx} y2={cy - r + 26} stroke="var(--accent-2)" strokeWidth="3" strokeLinecap="round" />
        <circle cx={cx} cy={cy - r + 26} r="3.5" fill="var(--accent-2)" />
      </g>
      <circle cx={cx} cy={cy} r="9" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  )
}
