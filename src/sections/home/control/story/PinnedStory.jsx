import { useEffect, useRef } from 'react'
import { whenIntroDone } from '@/lib/intro'
import Container from '@/components/layout/Container'
import { cn } from '@/lib/cn'
import { Send } from 'lucide-react'
import { fill } from '@/content/i18n/home'
import { formatClock, toneVar } from './beats'
import DayDial from './DayDial'
import { ComposeCard, ReplyBubble, SentRow, SlotsBubble, WeekGrid } from './pieces'
import { useStoryText } from './useStoryText'

const CHIP_ROW = 28 // px, height of one label in the cycling reply-type chip

/**
 * Large screens only, mounted after hydration: the section pins for ~4.5 viewport heights and
 * one screen morphs through the six beats as you scroll. GSAP is loaded here, on demand.
 */
export default function PinnedStory() {
  const root = useRef(null)
  const handRef = useRef(null)
  const story = useStoryText()
  const { beats, pinned } = story
  const STATUS = pinned.status

  useEffect(() => {
    let ctx
    let cancelled = false

    ;(async () => {
      // Let the intro film finish smoothly before loading and parsing GSAP.
      // Only where the pinned layout is shown (same query as .scrolly-pinned in index.css)
      if (!window.matchMedia('(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)').matches) return
      await new Promise((resolve) => whenIntroDone(resolve))
      if (cancelled) return
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (cancelled || !root.current) return
      gsap.registerPlugin(ScrollTrigger)

      // The typed email follows the current language.
      const TYPED = [story.email.subject, ...story.email.lines]
      const TYPED_TOTAL = TYPED.reduce((n, s) => n + s.length, 0)

      ctx = gsap.context((self) => {
        const q = self.selector
        const one = (s) => q(`[data-s="${s}"]`)[0]
        const clockDay = one('clock-day')
        const clockTime = one('clock-time')
        const hand = handRef.current
        const status = one('status')
        const captions = q('[data-caption]')
        const nodes = q('[data-node]')
        const typed = [one('t0'), one('t1'), one('t2')]

        const clock = { t: beats[0].minutes }
        const type = { c: 0 }
        let lastClock = ''
        let lastBeat = -1
        let lastTyped = -1

        const drawClock = () => {
          const { day, time } = formatClock(clock.t)
          const key = day + time
          if (key !== lastClock) {
            lastClock = key
            clockDay.textContent = story.day(day)
            clockTime.textContent = time
          }
          hand.style.transform = `rotate(${((clock.t % 1440) / 1440) * 360}deg)`
        }

        const drawTyping = () => {
          const c = Math.round(type.c)
          if (c === lastTyped) return
          lastTyped = c
          let left = c
          let caretOn = 0
          TYPED.forEach((full, i) => {
            const n = Math.max(0, Math.min(full.length, left))
            typed[i].textContent = full.slice(0, n)
            if (n > 0) caretOn = i
            left -= full.length
          })
          typed.forEach((el, i) => (el.dataset.caret = String(i === caretOn && c < TYPED_TOTAL)))
        }

        const setBeat = (i) => {
          if (i === lastBeat) return
          lastBeat = i
          captions.forEach((el, j) => (el.dataset.active = String(j === i)))
          nodes.forEach((el, j) => (el.dataset.state = j < i ? 'done' : j === i ? 'on' : 'off'))
          status.textContent = STATUS[i]
          status.style.color = toneVar[beats[i].tone]
          status.style.borderColor = `color-mix(in srgb, ${toneVar[beats[i].tone]} 45%, transparent)`
          hand.style.setProperty('--hand', toneVar[beats[i].tone])
        }

        // Starting state
        gsap.set(['[data-s="sent"]', '[data-s="reply"]', '[data-s="slots"]'], { autoAlpha: 0, y: 24 })
        gsap.set('[data-s="sent-status"]', { autoAlpha: 0 })
        gsap.set('[data-s="fu-b"]', { autoAlpha: 0 })
        gsap.set('[data-s="chip-row"]', { autoAlpha: 0 })
        gsap.set('[data-s="slot"]', { autoAlpha: 0, y: 8 })
        gsap.set('[data-s="calendar"]', { autoAlpha: 0, y: 48, scale: 0.97 })
        gsap.set('[data-s="booked-fill"]', { scaleY: 0 })
        gsap.set('[data-s="booked-note"]', { autoAlpha: 0, y: 8 })
        gsap.set('[data-s="plane"]', { autoAlpha: 0 })
        drawClock()
        drawTyping()
        setBeat(0)

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out', duration: 0.3 },
          onUpdate() {
            drawClock()
            drawTyping()
            setBeat(Math.min(5, Math.floor(tl.time())))
          },
          // The stage is pinned by CSS `position: sticky` (smooth, compositor-driven, no layout
          // shift). GSAP only reads scroll progress through the tall wrapper; it does not pin.
          // (GSAP pinning shook: transform pins lag native scroll, fixed pins count as CLS.)
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })

        // Progress rail runs the whole length
        tl.fromTo('[data-s="rail-fill"]', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 6, ease: 'none' }, 0)

        // 1 · Compose: typed by scroll
        tl.to(type, { c: TYPED_TOTAL, duration: 0.8, ease: 'none' }, 0.05)

        // 2 · Sent: button press, the card flies out, the sent row takes its place
        tl.to('[data-s="send-btn"]', { scale: 0.92, duration: 0.08, ease: 'power1.in' }, 1.0)
          .to('[data-s="send-btn"]', { scale: 1, duration: 0.1 }, 1.08)
          .to('[data-s="compose"]', { x: 120, y: -70, rotation: -5, scale: 0.7, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, 1.12)
          .fromTo(
            '[data-s="plane"]',
            { x: 0, y: 0, autoAlpha: 0, scale: 0.8 },
            { keyframes: [{ autoAlpha: 1, x: 60, y: -40, scale: 1.1, duration: 0.2 }, { autoAlpha: 0, x: 150, y: -110, scale: 0.6, duration: 0.3 }], ease: 'power1.in' },
            1.12,
          )
          .to('[data-s="sent"]', { autoAlpha: 1, y: 0 }, 1.45)
          .to('[data-s="sent-status"]', { autoAlpha: 1, duration: 0.2 }, 1.65)

        // 3 · Reply: the clock runs on to Wednesday, the reply arrives, follow-ups stop
        tl.to(clock, { t: beats[2].minutes, duration: 0.45, ease: 'power1.inOut' }, 1.85)
          .to('[data-s="reply"]', { autoAlpha: 1, y: 0 }, 2.25)
          .to('[data-s="fu-a"]', { autoAlpha: 0, duration: 0.12 }, 2.5)
          .to('[data-s="fu-b"]', { autoAlpha: 1, duration: 0.12 }, 2.6)

        // 4 · Classified: the chip cycles through reply types and lands on Interested
        tl.to('[data-s="chip-row"]', { autoAlpha: 1, duration: 0.15 }, 3.0)
          .to('[data-s="chip-col"]', { y: -CHIP_ROW * 6, duration: 0.65, ease: 'steps(6)' }, 3.1)
          .to(
            '[data-s="chip"]',
            {
              color: 'var(--stage-reply)',
              borderColor: 'color-mix(in srgb, var(--stage-reply) 50%, transparent)',
              backgroundColor: 'color-mix(in srgb, var(--stage-reply) 16%, transparent)',
              boxShadow: '0 0 22px -6px var(--stage-reply)',
              duration: 0.12,
            },
            3.76,
          )
          .to('[data-s="chip-dot"]', { backgroundColor: 'var(--stage-reply)', duration: 0.12 }, 3.76)

        // 5 · Slots: Nova answers with three times
        tl.to('[data-s="slots"]', { autoAlpha: 1, y: 0 }, 4.05).to('[data-s="slot"]', { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.2 }, 4.3)

        // 6 · Booked: the clock runs to Tuesday 10:00, the calendar slides over, the slot fills amber
        tl.to(clock, { t: beats[5].minutes, duration: 0.5, ease: 'power1.inOut' }, 4.85)
          .to('[data-s="thread"]', { autoAlpha: 0.12, scale: 0.95, y: -20, duration: 0.35 }, 5.0)
          .to('[data-s="calendar"]', { autoAlpha: 1, y: 0, scale: 1, duration: 0.35 }, 5.05)
          .to('[data-s="proposed"]', { autoAlpha: 0, duration: 0.15 }, 5.45)
          .to('[data-s="booked-fill"]', { scaleY: 1, duration: 0.25, ease: 'back.out(1.6)' }, 5.45)
          .to('[data-s="booked-note"]', { autoAlpha: 1, y: 0, duration: 0.2 }, 5.65)
          .to({}, { duration: 0.15 }, 5.85)

        // Late layout changes above the section (fonts, lazy hero) move the start point
        document.fonts?.ready.then(() => ScrollTrigger.refresh())
      }, root)
    })()

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [story, beats, STATUS])

  return (
    <div ref={root} className="relative h-[550vh]">
      <div data-s="stage" className="sticky top-0 h-screen overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_72%_55%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)]"
        />
        <Container className="relative grid h-full grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-14 pt-[76px] pb-6">
          {/* Left: clock, caption, rail */}
          <div className="flex flex-col">
            <p className="text-sm font-medium text-muted">
              <span className="rounded-full border border-border-strong px-2 py-0.5 text-xs text-fg">{pinned.example}</span>
              <span className="ml-2">{pinned.localTime}</span>
            </p>
            <div aria-hidden="true" className="mt-4 flex items-center gap-6">
              <DayDial ref={handRef} minutes={beats[0].minutes} tone="var(--hand, var(--stage-email))" className="size-28 shrink-0" />
              {/* Day stacked above the time; the time is sized for the wide display font so it never runs under the panel. */}
              <div className="flex min-w-0 flex-col gap-1">
                <span data-s="clock-day" className="text-xl font-semibold text-muted">
                  {beats[0].day}
                </span>
                <span
                  data-s="clock-time"
                  className="font-display whitespace-nowrap text-[clamp(3rem,5vw,5rem)] leading-[0.9] font-extrabold tracking-[-0.02em] text-fg tabular-nums"
                >
                  {beats[0].time}
                </span>
              </div>
            </div>
            <p aria-hidden="true" className="mt-3 flex items-center gap-2 text-xs text-muted">
              <span className="h-[3px] w-5 rounded-full bg-[color:var(--stage-email)]" /> {pinned.sendingWindow}
            </p>

            <ol className="mt-9 grid">
              {beats.map((b, i) => (
                <li
                  key={b.id}
                  data-caption
                  data-active={i === 0 ? 'true' : 'false'}
                  className="col-start-1 row-start-1 translate-y-3 opacity-0 transition-[opacity,translate] duration-500 ease-[var(--ease)] data-[active=true]:translate-y-0 data-[active=true]:opacity-100"
                >
                  <p className="text-sm font-semibold" style={{ color: toneVar[b.tone] }}>
                    {fill(pinned.step, { n: i + 1, total: beats.length, label: b.label })}
                    <span className="sr-only">
                      , {b.day} {b.time}
                    </span>
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-fg">{b.title}</h3>
                  <p className="mt-2 max-w-md text-pretty text-muted">{b.text}</p>
                  {b.detail && <p className="sr-only">{b.detail}</p>}
                </li>
              ))}
            </ol>

            <div aria-hidden="true" className="mt-9 max-w-md">
              <div className="relative h-px bg-border-strong">
                <div data-s="rail-fill" className="absolute inset-0 bg-gradient-to-r from-[color:var(--stage-email)] via-[color:var(--stage-reply)] to-[color:var(--stage-meet)]" />
              </div>
              <div className="mt-[-5px] flex justify-between">
                {beats.map((b) => (
                  <span key={b.id} data-node data-state="off" className="group flex w-0 flex-col items-center">
                    <span
                      className="size-[9px] rounded-full border border-border-strong bg-bg transition-[background,border-color,box-shadow] duration-300 group-data-[state=done]:border-transparent group-data-[state=done]:bg-[var(--c)] group-data-[state=on]:border-[var(--c)] group-data-[state=on]:bg-[var(--c)] group-data-[state=on]:shadow-[0_0_0_4px_color-mix(in_srgb,var(--c)_25%,transparent)]"
                      style={{ '--c': toneVar[b.tone] }}
                    />
                    <span className="mt-2 text-xs whitespace-nowrap text-muted transition-colors group-data-[state=on]:text-fg">{b.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: the one product screen that morphs */}
          <div aria-hidden="true" className="glass relative rounded-[28px] p-5">
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <span className="relative grid size-8 place-items-center rounded-full bg-accent-soft">
                <span className="size-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-fg">Nova</p>
                <p className="text-xs text-muted">{pinned.threadWith}</p>
              </div>
              <span data-s="status" className="ml-auto rounded-full border px-3 py-1 text-xs font-semibold transition-colors">
                {STATUS[0]}
              </span>
            </div>
            <div className="relative mt-4 h-[400px]">
              <div data-s="thread" className="flex flex-col gap-3">
                <SentRow />
                <ReplyBubble cycling className="mr-10" />
                <SlotsBubble className="w-[86%]" />
              </div>
              <div className="absolute inset-x-0 top-0">
                <ComposeCard typed />
                <span data-s="plane" className="absolute right-24 bottom-4 grid size-9 place-items-center rounded-full bg-accent text-on-accent shadow-[0_0_30px_var(--accent)]">
                  <Send className="size-4" />
                </span>
              </div>
              <WeekGrid className={cn('absolute inset-x-0 top-0')} />
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
