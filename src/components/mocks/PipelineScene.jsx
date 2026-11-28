import { useEffect, useLayoutEffect, useState } from 'react'
import { CalendarCheck, Mail, Reply, UserRound, Video } from 'lucide-react'
import { useTilt } from '@/hooks/useTilt'
import { cn } from '@/lib/cn'

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const INTRO_KEY = 'pipeline-intro-seen'

/** The four stages of one lead's journey. Example data only. */
const stages = [
  { id: 'lead', icon: UserRound, label: 'Lead', color: 'var(--stage-lead)', title: 'Dana R.', detail: 'VP Finance · Northfield', pos: { left: 30, top: 30 } },
  { id: 'email', icon: Mail, label: 'Email sent', color: 'var(--stage-email)', title: 'A quick idea for Q3 pipeline', detail: '09:42 in her time zone', pos: { left: 320, top: 60 } },
  { id: 'reply', icon: Reply, label: 'Reply: Interested', color: 'var(--stage-reply)', title: '“Looks relevant. Next week?”', detail: 'Answered with 3 slots', pos: { left: 40, top: 250 } },
  { id: 'meet', icon: CalendarCheck, label: 'Meeting', color: 'var(--stage-meet)', title: 'Tue 10:00 · with Sam', detail: 'Google Meet link sent', pos: { left: 320, top: 330 } },
]

/** Path through the card centres on the 560×520 plane (shared by the drawn track and the travelling emails). */
const TRACK = 'M135 80 C 260 60, 300 120, 425 110 S 230 270, 145 300 S 320 400, 425 380'

function StageCard({ stage, booked }) {
  const Icon = stage.icon
  return (
    <div className="scene-card-face glass rounded-[18px] p-3.5">
      <div className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg text-white" style={{ backgroundColor: stage.color }}>
          <Icon aria-hidden="true" className="size-3.5" />
        </span>
        <span className="text-xs font-semibold" style={{ color: stage.id === 'meet' ? 'var(--stage-meet-text)' : stage.color }}>
          {stage.label}
        </span>
        {booked && (
          <span className="booked-badge ml-auto rounded-full bg-ok-soft px-2 py-0.5 text-[11px] font-bold text-ok-text">Booked</span>
        )}
      </div>
      <p className="mt-2 truncate font-display text-[15px] font-semibold tracking-[-0.01em]">{stage.title}</p>
      <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted">
        {stage.id === 'meet' && <Video aria-hidden="true" className="size-3" />}
        {stage.detail}
      </p>
    </div>
  )
}

/**
 * Hero visual: one lead's journey as a 3D pipeline built with CSS transforms.
 * Plays a short starting animation on page load (and on the first client visit per session);
 * tilts with the mouse on large screens. Phones get a flat vertical version.
 */
export default function PipelineScene() {
  const [intro, setIntro] = useState(true)
  const tilt = useTilt(5)

  useIsomorphicLayoutEffect(() => {
    try {
      // Client-side navigation back to home within a session: skip the intro.
      if (sessionStorage.getItem(INTRO_KEY) && performance.now() > 4000) setIntro(false)
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Storage blocked: the intro simply plays.
    }
  }, [])

  return (
    <figure aria-label="Example: Nova takes one lead from first email to a booked meeting" className="relative">
      {/* Large screens: 3D scene */}
      <div className={cn('scene hidden h-[470px] items-center justify-center md:flex', intro && 'intro')}>
        <div className="scene-tilt" {...tilt}>
          <div className="scene-plane scale-[0.82] xl:scale-100">
            <svg aria-hidden="true" viewBox="0 0 560 520" className="scene-track">
              <path d={TRACK} fill="none" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" />
            </svg>
            {[0, 1, 2].map((p) => (
              <span key={p} aria-hidden="true" className="scene-packet" style={{ '--track': `path('${TRACK}')`, '--p': p }} />
            ))}
            {stages.map((stage, i) => (
              <div key={stage.id} className="scene-card" style={{ left: stage.pos.left, top: stage.pos.top, '--i': i }}>
                <StageCard stage={stage} booked={stage.id === 'meet'} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phones: the same journey, flat */}
      <ol className="relative space-y-3 md:hidden">
        <span aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-[var(--stage-lead)] via-accent to-[var(--stage-meet)]" />
        {stages.map((stage, i) => (
          <li key={stage.id} className="enter relative" style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
            <StageCard stage={stage} booked={stage.id === 'meet'} />
          </li>
        ))}
      </ol>
    </figure>
  )
}
