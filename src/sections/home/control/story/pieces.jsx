import { CalendarCheck, Check, CornerDownLeft, Send, Sparkles, Video } from 'lucide-react'
import { cn } from '@/lib/cn'
import { DAY_KEYS, fill } from '@/content/i18n/home'
import { lead } from './beats'
import { useStoryText } from './useStoryText'

/**
 * Presentational pieces of the product "screen". Used twice: whole, inside the pinned story
 * (where GSAP finds them by their data-s attribute), and one at a time as the small visual
 * beside each beat in the plain list. Everything here is decorative: the beat text says it all.
 */

function Avatar({ children, tone }) {
  return (
    <span
      className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-bold text-bg"
      style={{ background: tone }}
    >
      {children}
    </span>
  )
}

/** One line of the email. With `typed`, the visible text is filled in by GSAP over an invisible copy (no reflow). */
function TypedLine({ text, name, typed, className }) {
  if (!typed) return <span className={className}>{text}</span>
  return (
    <span className={cn('grid', className)}>
      <span className="invisible col-start-1 row-start-1">{text}</span>
      <span
        data-s={name}
        className="col-start-1 row-start-1 data-[caret=true]:after:ml-px data-[caret=true]:after:inline-block data-[caret=true]:after:h-[1.05em] data-[caret=true]:after:w-[2px] data-[caret=true]:after:translate-y-[3px] data-[caret=true]:after:bg-accent data-[caret=true]:after:content-['']"
      />
    </span>
  )
}

export function ComposeCard({ typed = false, className }) {
  const { email, leadRole, screen } = useStoryText()
  return (
    <div data-s="compose" className={cn('rounded-2xl border border-border-strong bg-surface-2/80 p-4', className)}>
      <div className="flex items-center gap-2 border-b border-border pb-3 text-sm">
        <span className="text-muted">{screen.to}</span>
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-fg">
          {lead.name}, {leadRole}
        </span>
        <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted">
          <Sparkles className="size-3.5 text-accent" /> {screen.draftedBy}
        </span>
      </div>
      <div className="mt-3 flex gap-1 text-[15px] font-semibold text-fg">
        <span className="shrink-0 font-normal text-muted">{screen.subject}</span>
        <TypedLine text={email.subject} name="t0" typed={typed} />
      </div>
      <div className="mt-2 space-y-1.5 text-[15px] leading-snug text-fg/90">
        <TypedLine text={email.lines[0]} name="t1" typed={typed} className="block" />
        <TypedLine text={email.lines[1]} name="t2" typed={typed} className="block" />
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-muted">{screen.spamChecked}</span>
        <span
          data-s="send-btn"
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-sm font-semibold text-on-accent"
        >
          <Send className="size-3.5" /> {screen.send}
        </span>
      </div>
    </div>
  )
}

export function SentRow({ className }) {
  const { email, screen, day } = useStoryText()
  return (
    <div data-s="sent" className={cn('rounded-2xl border border-border bg-surface-2/60 p-3.5', className)}>
      <div className="flex items-center gap-3">
        <Avatar tone="var(--stage-email)">{screen.you}</Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-fg">{email.subject}</p>
          <p className="truncate text-xs text-muted">{fill(screen.sentTo, { name: lead.name, day: day('Mon'), time: '09:42' })}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ok-soft px-2.5 py-1 text-xs font-semibold text-ok-text">
          <Check className="size-3.5" /> {screen.sent}
        </span>
      </div>
      <p data-s="sent-status" className="mt-2.5 flex items-center gap-1.5 border-t border-border pt-2.5 text-xs text-muted">
        <span className="size-1.5 rounded-full bg-ok-text" />
        {screen.sentFrom}
        <span className="ml-auto grid text-right">
          <span data-s="fu-a" className="col-start-1 row-start-1">{screen.followUpScheduled}</span>
          <span data-s="fu-b" className="invisible col-start-1 row-start-1" style={{ color: 'var(--stage-reply)' }}>
            {screen.followUpsStopped}
          </span>
        </span>
      </p>
    </div>
  )
}

/** The reply-type chip. With `cycling`, it holds every type in a column that GSAP scrolls through. */
export function TypeChip({ cycling = false }) {
  const { replyTypes } = useStoryText()
  if (!cycling) {
    return (
      <span
        className="inline-flex h-7 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold"
        style={{ color: 'var(--stage-reply)', borderColor: 'color-mix(in srgb, var(--stage-reply) 45%, transparent)', background: 'color-mix(in srgb, var(--stage-reply) 14%, transparent)' }}
      >
        <span className="size-1.5 rounded-full" style={{ background: 'var(--stage-reply)' }} />
        {replyTypes[replyTypes.length - 1]}
      </span>
    )
  }
  return (
    <span
      data-s="chip"
      className="inline-flex h-7 items-center gap-1.5 overflow-hidden rounded-full border border-border-strong bg-surface px-3 text-xs font-semibold text-muted"
    >
      <span data-s="chip-dot" className="size-1.5 shrink-0 rounded-full bg-muted" />
      <span className="h-7 overflow-hidden">
        <span data-s="chip-col" className="flex flex-col">
          {replyTypes.map((t) => (
            <span key={t} className="flex h-7 shrink-0 items-center whitespace-nowrap">
              {t}
            </span>
          ))}
        </span>
      </span>
    </span>
  )
}

export function ReplyBubble({ cycling = false, showChip = true, className }) {
  const { reply, screen, day } = useStoryText()
  return (
    <div data-s="reply" className={cn('rounded-2xl rounded-tl-md border border-border bg-surface/90 p-3.5', className)}>
      <div className="flex items-center gap-2.5">
        <Avatar tone="var(--stage-reply)">DR</Avatar>
        <p className="text-sm font-semibold text-fg">{lead.name}</p>
        <span className="text-xs text-muted">{day('Wed')} 14:05</span>
        <CornerDownLeft className="ml-auto size-4 text-muted" />
      </div>
      <p className="mt-2 text-[15px] text-fg">“{reply}”</p>
      {showChip && (
        <div data-s="chip-row" className="mt-3 flex items-center gap-2 text-xs text-muted">
          <span>{screen.replyType}</span>
          <TypeChip cycling={cycling} />
        </div>
      )}
    </div>
  )
}

export function SlotsBubble({ className }) {
  const { slots, screen } = useStoryText()
  return (
    <div data-s="slots" className={cn('ml-auto rounded-2xl rounded-tr-md border border-accent-line bg-accent-soft/70 p-3.5', className)}>
      <div className="flex items-center gap-2 text-xs text-muted">
        <Sparkles className="size-3.5 text-accent" /> {screen.novaInThread}
      </div>
      <p className="mt-1.5 text-[15px] text-fg">{screen.slotsMessage}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {slots.map((s, i) => (
          <span
            key={s}
            data-s="slot"
            className={cn(
              'rounded-lg border px-2.5 py-1 text-sm font-semibold tabular-nums',
              i === 0 ? 'border-[color:var(--stage-meet)] text-[color:var(--stage-meet-text)]' : 'border-border-strong text-fg',
            )}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

const HOURS = [9, 10, 11, 12, 13, 14, 15, 16]
/** Monday to Friday, as English day keys. */
const DAYS = DAY_KEYS.slice(0, 5)
/** Example busy blocks on the rep's calendar: [dayIndex, startHour, lengthHours]. */
const BUSY = [
  [0, 9, 1],
  [0, 13, 1.5],
  [1, 14, 1],
  [2, 9.5, 1],
  [3, 15, 1],
  [4, 10, 2],
]
/** The three proposed slots: [dayIndex, startHour]. Tue 10:00 is the one that gets booked. */
const PROPOSED = [
  [1, 10],
  [2, 14.5],
  [3, 11],
]

export function WeekGrid({ rowH = 30, compact = false, className }) {
  const { booked, screen, day } = useStoryText()
  const top = (h) => (h - 9) * rowH
  return (
    <div data-s="calendar" className={cn('rounded-2xl border border-border-strong bg-surface/95 p-3.5', className)}>
      <div className="mb-2.5 flex items-center gap-2 text-sm">
        <CalendarCheck className="size-4 text-muted" />
        <span className="font-semibold text-fg">{screen.repsCalendar}</span>
        <span className="text-xs text-muted">{screen.nextWeek}</span>
      </div>
      <div className="grid grid-cols-[2.25rem_repeat(5,minmax(0,1fr))] gap-x-1">
        <span />
        {DAYS.map((d) => (
          <span key={d} className={cn('pb-1.5 text-center text-xs font-semibold', d === 'Tue' ? 'text-fg' : 'text-muted')}>
            {day(d)}
          </span>
        ))}
        <div className="relative" style={{ height: HOURS.length * rowH }}>
          {HOURS.map((h) => (
            <span key={h} className="absolute right-1.5 -translate-y-1/2 text-[11px] tabular-nums text-muted" style={{ top: top(h) }}>
              {compact && h % 2 ? '' : `${h}:00`}
            </span>
          ))}
        </div>
        {DAYS.map((d, di) => (
          <div key={d} className="relative rounded-md bg-surface-2/50" style={{ height: HOURS.length * rowH }}>
            {HOURS.slice(1).map((h) => (
              <span key={h} className="absolute inset-x-0 border-t border-border/70" style={{ top: top(h) }} />
            ))}
            {BUSY.filter(([bd]) => bd === di).map(([, s, len]) => (
              <span
                key={s}
                className="absolute inset-x-0.5 rounded-[5px] bg-[repeating-linear-gradient(135deg,var(--surface-3)_0_4px,transparent_4px_8px)] ring-1 ring-border-strong"
                style={{ top: top(s) + 1, height: len * rowH - 2 }}
              />
            ))}
            {PROPOSED.filter(([pd]) => pd === di).map(([, s]) => (
              <span
                key={s}
                data-s={di === 1 ? 'proposed-main' : 'proposed'}
                className="absolute inset-x-0.5 rounded-[5px] border border-dashed border-[color:var(--stage-meet)]/70"
                style={{ top: top(s) + 1, height: rowH - 2 }}
              />
            ))}
            {di === 1 && (
              <span
                data-s="booked-fill"
                className="absolute inset-x-0.5 origin-top overflow-hidden rounded-[5px] px-1 text-[10px] leading-tight font-bold text-bg shadow-[0_0_24px_-4px_var(--stage-meet)]"
                style={{ top: top(10) + 1, height: rowH - 2, background: 'var(--stage-meet)' }}
              >
                <span className="flex h-full items-center justify-center gap-1 whitespace-nowrap">
                  <Video className="size-3 shrink-0" /> {compact ? '' : lead.name}
                </span>
              </span>
            )}
          </div>
        ))}
      </div>
      <p
        data-s="booked-note"
        className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold"
        style={{ color: 'var(--stage-meet-text)', background: 'color-mix(in srgb, var(--stage-meet) 12%, transparent)' }}
      >
        <Video className="size-4 shrink-0" />
        {booked}
      </p>
    </div>
  )
}
