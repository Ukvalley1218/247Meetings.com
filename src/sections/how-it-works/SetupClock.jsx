import { useRef } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import Container from '@/components/layout/Container'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import SmartLink from '@/components/ui/SmartLink'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { cn } from '@/lib/cn'
import SetupVisual from './SetupVisuals'

const pad = (n) => String(n).padStart(2, '0')
const R = 92
const C = 2 * Math.PI * R

/** The 24-hour dial: four setup segments light up as you scroll; the hand follows progress. */
function Dial({ progress, active, steps, ofLabel }) {
  const seg = C / steps.length
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute inset-0 size-full -rotate-90">
        <circle cx="100" cy="100" r={R} fill="none" stroke="var(--border)" strokeWidth="6" />
        {steps.map((_, i) => {
          const fill = Math.max(0, Math.min(1, progress * steps.length - i))
          return (
            <circle
              key={i}
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${Math.max(0.001, seg * fill - 3)} ${C}`}
              strokeDashoffset={-i * seg - 1.5}
              opacity={fill <= 0 ? 0 : i <= active ? 1 : 0.35}
            />
          )
        })}
      </svg>
      <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute inset-0 size-full">
        {Array.from({ length: 24 }, (_, h) => (
          <line key={h} x1="100" y1={h % 6 === 0 ? 20 : 23} x2="100" y2="27" stroke={h % 6 === 0 ? 'var(--muted)' : 'var(--faint)'} strokeWidth={h % 6 === 0 ? 1.6 : 1} transform={`rotate(${h * 15} 100 100)`} />
        ))}
      </svg>
      {/* Hand: an HTML element so its rotation stays smooth */}
      <div aria-hidden="true" className="absolute inset-0" style={{ transform: `rotate(${progress * 360}deg)`, transition: 'transform 0.15s linear' }}>
        <span className="absolute left-1/2 top-[11%] h-[17%] w-[3px] -translate-x-1/2 rounded-full bg-accent shadow-[0_0_14px_var(--accent)]" />
        <span className="absolute left-1/2 top-[9.5%] size-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_16px_var(--accent)]" />
      </div>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-display text-6xl font-semibold text-fg tabular-nums">{pad(active + 1)}</p>
          <p className="mt-1 text-sm text-muted">{ofLabel.replace('{n}', pad(steps.length))}</p>
        </div>
      </div>
    </div>
  )
}

function StepText({ step }) {
  const Icon = step.icon
  return (
    <>
      <p className="flex items-center gap-2 text-sm font-semibold text-accent">
        {Icon && <Icon aria-hidden="true" className="size-4" />}
        {step.label}
      </p>
      <h3 className="mt-3 text-[1.75rem] leading-[1.15] font-semibold lg:text-[2rem]">{step.title}</h3>
      <p className="mt-3 text-lg leading-relaxed text-muted">{step.text}</p>
      <ul className="mt-4 space-y-2">
        {step.bullets.map((b, i) => (
          <li key={i} className="flex gap-2.5 text-sm">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
            {b}
          </li>
        ))}
      </ul>
      {step.link && (
        <SmartLink href={step.link.href} className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          {step.link.label}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </SmartLink>
      )}
    </>
  )
}

/**
 * How it works, Part 1: setup on a 24-hour dial. Both layouts are in the HTML; CSS shows the
 * one that fits (.scrolly-pinned / .scrolly-stacked), so nothing changes size after load.
 */
export default function SetupClock({ setup }) {
  const wrapRef = useRef(null)
  const progress = useScrollProgress(wrapRef, { mode: 'pin' })
  const steps = setup.items
  const n = steps.length
  const p = progress ?? 0
  const active = Math.min(n - 1, Math.floor(p * n))

  return (
    <section id="setup" aria-labelledby="setup-title" className="relative py-14 lg:py-20">
      <Container>
        <SectionHeading eyebrow={setup.eyebrow} title={<span id="setup-title">{setup.title}</span>} description={setup.description} />
      </Container>

      {/* Pinned: dial left, step + live visual right */}
      <div ref={wrapRef} className="scrolly-pinned relative mt-6 h-[420vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-[76px]">
          <Container className="grid w-full grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] items-center gap-14">
            <Dial progress={p} active={active} steps={steps} ofLabel={setup.dialOf} />
            <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:items-center">
              <div key={`t${active}`} className="animate-panel min-w-0">
                <StepText step={steps[active]} />
              </div>
              <div key={`v${active}`} className="min-w-0">
                <SetupVisual index={active} text={setup.visuals} />
              </div>
            </div>
          </Container>
        </div>
      </div>

      {/* Stacked: phones, short screens, reduced motion */}
      <Container className="scrolly-stacked">
        <ol className="mt-12 space-y-12">
          {steps.map((step, i) => {
            return (
              <Reveal as="li" key={i} className={cn('grid items-center gap-8 lg:grid-cols-2 lg:gap-14')}>
                <div className="min-w-0">
                  <p className="mb-2 text-sm text-faint tabular-nums">
                    {pad(i + 1)} / {pad(n)}
                  </p>
                  <StepText step={step} />
                </div>
                <div className="min-w-0">
                  <SetupVisual index={i} text={setup.visuals} />
                </div>
              </Reveal>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
