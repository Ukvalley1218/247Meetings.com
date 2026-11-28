import Reveal from '@/components/marketing/Reveal'
import { cn } from '@/lib/cn'
import { fill } from '@/content/i18n/home'
import { toneVar } from './beats'
import { ComposeCard, ReplyBubble, SentRow, SlotsBubble, WeekGrid } from './pieces'
import { useStoryText } from './useStoryText'

function TypesRow() {
  const { replyTypes, list } = useStoryText()
  return (
    <div className="rounded-2xl border border-border bg-surface/90 p-3.5">
      <p className="text-xs text-muted">{list.typesIntro}</p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {replyTypes.map((t, i) => {
          // The last type (Interested) is the one Dana's reply gets.
          const on = i === replyTypes.length - 1
          return (
            <span
              key={t}
              className={cn('rounded-full border px-2.5 py-0.5 text-xs font-semibold', on ? '' : 'border-border text-muted opacity-60')}
              style={
                on
                  ? { color: 'var(--stage-reply)', borderColor: 'var(--stage-reply)', background: 'color-mix(in srgb, var(--stage-reply) 14%, transparent)' }
                  : undefined
              }
            >
              {t}
            </span>
          )
        })}
      </div>
    </div>
  )
}

const visuals = {
  compose: () => <ComposeCard />,
  sent: () => <SentRow />,
  reply: () => <ReplyBubble showChip={false} />,
  classified: () => <TypesRow />,
  slots: () => <SlotsBubble className="max-w-sm" />,
  booked: () => <WeekGrid rowH={22} compact />,
}

/**
 * The story as a plain vertical timeline. This is what the pre-rendered HTML contains, and what
 * phones, tablets, short screens and reduced-motion visitors keep.
 */
export default function BeatList() {
  const { beats, list } = useStoryText()
  return (
    <ol className="relative mx-auto mt-12 max-w-5xl space-y-12 lg:mt-16">
      <span aria-hidden="true" className="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-[color:var(--stage-email)] via-[color:var(--stage-reply)] to-[color:var(--stage-meet)] opacity-50" />
      {beats.map((b, i) => {
        const Visual = visuals[b.id]
        return (
          <Reveal as="li" key={b.id} delay={60} className="relative pl-9 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-start md:gap-10">
            <span
              aria-hidden="true"
              className="absolute top-3 left-0 size-[15px] rounded-full border-2 bg-bg"
              style={{ borderColor: toneVar[b.tone], boxShadow: `0 0 0 4px color-mix(in srgb, ${toneVar[b.tone]} 18%, transparent)` }}
            />
            <div>
              <p className="flex items-baseline gap-2.5">
                <span className="text-base font-semibold text-muted">{b.day}</span>
                <span className="font-display text-5xl leading-none font-extrabold tracking-[-0.04em] text-fg tabular-nums">{b.time}</span>
                <span className="ml-1 text-sm font-medium" style={{ color: toneVar[b.tone] }}>
                  {fill(list.step, { n: i + 1, total: beats.length, label: b.label })}
                </span>
              </p>
              <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-fg">{b.title}</h3>
              <p className="mt-1.5 max-w-md text-pretty text-muted">{b.text}</p>
              {b.detail && <p className="sr-only">{b.detail}</p>}
            </div>
            <div aria-hidden="true" className="mt-5 md:mt-0">
              <Visual />
            </div>
          </Reveal>
        )
      })}
    </ol>
  )
}
