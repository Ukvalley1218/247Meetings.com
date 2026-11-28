import { useMemo, useState } from 'react'
import { ArrowRight, Inbox, Sparkles } from 'lucide-react'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/marketing/SectionHeading'
import Badge from '@/components/ui/Badge'
import { useHomeText } from '@/content/i18n/home'
import { cn } from '@/lib/cn'
import PlayPause from './sim/PlayPause'
import { REPLY_STREAM, REPLY_TYPES, staticCounts } from './sim/replyData'
import { useSimVisibility, useTicker } from './sim/useSim'

const TICK_MS = 1300

const TONE = {
  ok: { text: 'text-ok-text', soft: 'bg-ok-soft', ring: 'ring-ok', color: 'var(--ok)' },
  warn: { text: 'text-warn-text', soft: 'bg-warn-soft', ring: 'ring-warn', color: 'var(--warn)' },
  danger: { text: 'text-danger-text', soft: 'bg-danger-soft', ring: 'ring-danger', color: 'var(--danger)' },
  accent: { text: 'text-accent', soft: 'bg-accent-soft', ring: 'ring-accent', color: 'var(--accent)' },
  neutral: { text: 'text-muted', soft: 'bg-surface-2', ring: 'ring-border-strong', color: 'var(--muted)' },
}

const lastN = (n) =>
  REPLY_STREAM.slice(-n - 1, -1)
    .reverse()
    .map((r, i) => ({ ...r, key: `s${i}` }))

/** Live reply sorter: example replies arrive and Nova sorts each into one of the nine reply types. */
export default function ReplySorter() {
  const { replies: text } = useHomeText()
  /** Reply types (by id) and the example replies, with their words in the current language. */
  const byId = useMemo(() => Object.fromEntries(REPLY_TYPES.map((t, i) => [t.id, { ...t, ...text.types[i] }])), [text])
  const types = REPLY_TYPES.map((t) => byId[t.id])
  const stream = useMemo(() => REPLY_STREAM.map((r, i) => ({ ...r, ...text.stream[i] })), [text])
  const [state, setState] = useState(() => ({
    counts: staticCounts(),
    cursor: REPLY_STREAM.length - 1,
    phase: 'sorted',
    serial: 0,
    history: lastN(3),
    flash: null,
  }))
  const [selected, setSelected] = useState('Interested')
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const { ref, onScreen, reduced } = useSimVisibility()
  const holding = hovered || focused
  const running = onScreen && !reduced && !paused && !holding

  useTicker(
    () =>
      setState((s) => {
        if (s.phase === 'sorted') {
          return { ...s, cursor: (s.cursor + 1) % REPLY_STREAM.length, phase: 'reading', serial: s.serial + 1, flash: null }
        }
        const reply = REPLY_STREAM[s.cursor]
        return {
          ...s,
          phase: 'sorted',
          counts: { ...s.counts, [reply.type]: s.counts[reply.type] + 1 },
          history: [{ ...REPLY_STREAM[(s.cursor - 1 + REPLY_STREAM.length) % REPLY_STREAM.length], key: `h${s.serial}` }, ...s.history].slice(0, 3),
          flash: { type: reply.type, key: s.serial },
        }
      }),
    TICK_MS,
    running,
  )

  const reply = stream[state.cursor]
  const replyType = byId[reply.type]
  const sorted = state.phase === 'sorted'
  const total = Object.values(state.counts).reduce((a, b) => a + b, 0)
  const detail = byId[selected]

  return (
    <section
      id="replies"
      className="relative py-14 lg:py-24"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
      }}
    >
      <Container>
        <SectionHeading
          eyebrow={text.eyebrow}
          title={text.title}
          description={text.description}
        />

        <div
          ref={ref}
          className="glass cr-grid mt-10 grid gap-6 rounded-[28px] p-5 sm:p-8 lg:mt-14 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-10 lg:p-10"
        >
          {/* ---- Incoming ---- */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 text-sm font-semibold text-fg">
                <Inbox aria-hidden="true" className="size-4 text-[var(--stage-reply)]" />
                {text.incoming}
              </p>
              <div className="flex items-center gap-2">
                <Badge>{text.example}</Badge>
                {!reduced && (
                  <PlayPause paused={paused} onToggle={() => setPaused((p) => !p)} playText={text.play} pauseText={text.pause} />
                )}
              </div>
            </div>
            <p className="mt-1 h-4 text-xs text-faint">
              {!reduced && holding && !paused ? text.pausedWhileLooking : ''}
            </p>

            <div className="relative mt-3 min-h-[172px]" aria-hidden="true">
              <article
                key={state.serial}
                className="rounded-2xl border border-border-strong bg-surface p-4 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] transition-[opacity,transform,filter] duration-700 ease-[var(--ease)] starting:-translate-y-6 starting:opacity-0 starting:blur-sm"
                style={{ borderTop: '2px solid var(--stage-reply)' }}
              >
                <p className="text-xs font-semibold text-muted">{reply.from}</p>
                <p className="mt-1.5 text-[15px] leading-snug text-fg">“{reply.text}”</p>
                <div className="mt-4 flex min-h-7 flex-wrap items-center gap-2 border-t border-border pt-3 text-xs">
                  {sorted ? (
                    <>
                      <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold', TONE[replyType.tone].soft, TONE[replyType.tone].text)}>
                        <replyType.icon className="size-3.5" />
                        {replyType.name}
                      </span>
                      <ArrowRight className="size-3.5 text-faint" />
                      <span className="font-semibold text-fg">{replyType.short}</span>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-muted">
                      <Sparkles className="size-3.5 animate-pulse text-accent" />
                      {text.reading}
                    </span>
                  )}
                </div>
              </article>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-muted">{text.justSorted}</p>
              <ul className="mt-2 grid gap-1.5">
                {state.history.map((h) => {
                  const t = byId[h.type]
                  return (
                    <li
                      key={h.key}
                      className="flex min-w-0 items-center gap-2 rounded-lg border border-border bg-bg/50 px-3 py-2 text-xs transition-[opacity,transform] duration-500 starting:-translate-y-1 starting:opacity-0"
                    >
                      <t.icon aria-hidden="true" className={cn('size-3.5 shrink-0', TONE[t.tone].text)} />
                      <span className="shrink-0 font-semibold text-fg">{t.name}</span>
                      <span aria-hidden="true" className="text-faint">→</span>
                      <span className="min-w-0 truncate text-muted">{t.short}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          {/* ---- Buckets ---- */}
          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-fg">{text.nineTypes}</p>
              <p className="text-xs text-muted">
                {text.sorted} <span className="font-bold text-fg tabular-nums">{total}</span>
              </p>
            </div>
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
              {types.map((t) => {
                const tone = TONE[t.tone]
                const isSel = selected === t.id
                const isFlash = state.flash?.type === t.id
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      aria-pressed={isSel}
                      aria-controls="reply-detail"
                      onClick={() => setSelected(t.id)}
                      className={cn(
                        'relative flex h-full w-full flex-col items-start rounded-xl border bg-surface/70 p-2.5 text-left transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-border-strong sm:p-3.5',
                        isSel ? 'border-accent bg-accent-soft/60' : 'border-border',
                      )}
                    >
                      {isFlash && (
                        <span
                          key={state.flash.key}
                          aria-hidden="true"
                          className={cn(
                            'pointer-events-none absolute -inset-px rounded-xl opacity-0 ring-2 transition-opacity duration-[1200ms] starting:opacity-100',
                            tone.ring,
                          )}
                        />
                      )}
                      <span className="flex w-full items-center justify-between gap-1">
                        <t.icon aria-hidden="true" className={cn('size-4 shrink-0', tone.text)} />
                        <span className="font-display text-lg leading-none font-bold text-fg tabular-nums sm:text-xl">
                          {state.counts[t.id]}
                        </span>
                      </span>
                      <span className="mt-2 text-[13px] leading-tight font-semibold text-fg sm:text-sm">{t.name}</span>
                      <span className="mt-1 hidden text-xs leading-snug text-muted sm:block">→ {t.short}</span>
                      <span className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-bg/80" aria-hidden="true">
                        <span
                          className="block h-full rounded-full transition-[width] duration-700 ease-[var(--ease)]"
                          style={{ width: `${Math.min(100, (state.counts[t.id] / Math.max(1, total)) * 300)}%`, background: tone.color }}
                        />
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div
              id="reply-detail"
              aria-live="polite"
              aria-atomic="true"
              className="mt-4 rounded-2xl border border-border-strong bg-bg/60 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold', TONE[detail.tone].soft, TONE[detail.tone].text)}>
                  <detail.icon aria-hidden="true" className="size-3.5" />
                  {detail.name}
                </span>
                <span className="text-xs text-faint">{text.hint}</span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-faint">{text.exampleReply}</p>
                  <p className="mt-1 text-sm text-fg">{detail.example}</p>
                </div>
                <div>
                  <p className="text-xs text-faint">{text.whatNovaDoes}</p>
                  <p className="mt-1 text-sm font-semibold text-fg">{detail.action}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
