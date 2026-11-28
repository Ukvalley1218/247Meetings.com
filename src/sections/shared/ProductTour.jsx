import { useRef, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/marketing/SectionHeading'
import ApprovalsMock from '@/components/mocks/ApprovalsMock'
import BookingsMock from '@/components/mocks/BookingsMock'
import DashboardMock from '@/components/mocks/DashboardMock'
import RepliesMock from '@/components/mocks/RepliesMock'
import SmartLink from '@/components/ui/SmartLink'
import { productTour } from '@/content/home'
import { cn } from '@/lib/cn'

const mocks = { dashboard: DashboardMock, approvals: ApprovalsMock, replies: RepliesMock, bookings: BookingsMock }
const baseTabs = productTour.tabs

/** Where each screen sits in the 3D stack, by distance behind the active one. */
function stackStyle(offset) {
  if (offset === 0) return { transform: 'translate3d(0,0,0) rotateX(0deg)', opacity: 1, zIndex: 10 }
  const d = Math.min(offset, 3)
  return {
    transform: `translate3d(0, ${-d * 26}px, ${-d * 90}px) rotateX(${d * 4}deg)`,
    opacity: 1 - d * 0.22,
    filter: `blur(${d}px)`,
    zIndex: 10 - d,
  }
}

/**
 * Product tour: the four screens sit in a 3D stack; picking a tab brings that screen forward.
 * Tabs follow the ARIA tabs pattern (arrow keys move between them).
 * `text` (optional) translates the words: { eyebrow, title, description, tablistLabel,
 * tabs: [{ label, title, text, bullets, more }] in tab order }. Without it, the English in content/home.js.
 */
export default function ProductTour({ text }) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])
  const heading = text ?? productTour
  const tabs = text ? baseTabs.map((t, i) => ({ ...t, ...text.tabs[i] })) : baseTabs
  const tab = tabs[active]

  function onKeyDown(event, i) {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (i + keys[event.key] + tabs.length) % tabs.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <Section id="product" className="sky">
      <SectionHeading eyebrow={heading.eyebrow} title={heading.title} description={heading.description} />

      <div role="tablist" aria-label={text?.tablistLabel ?? 'Product screens'} className="glass mx-auto mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-2xl p-1.5 no-scrollbar">
        {tabs.map((t, i) => {
          const Icon = t.icon
          const on = i === active
          return (
            <button
              key={t.id}
              ref={(el) => (tabRefs.current[i] = el)}
              id={`tour-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="tour-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-[15px] font-semibold transition-colors duration-300',
                on ? 'bg-accent text-on-accent shadow-soft' : 'text-muted hover:text-fg',
              )}
            >
              <Icon aria-hidden="true" className="size-4" />
              {t.label}
            </button>
          )
        })}
      </div>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-14">
        <div id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${tab.id}`} key={tab.id} className="animate-panel min-w-0">
          <h3 className="text-[1.75rem] leading-[1.1] font-bold tracking-[-0.03em] lg:text-[2.125rem]">{tab.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-muted">{tab.text}</p>
          <ul className="mt-6 space-y-3">
            {tab.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Check aria-hidden="true" className="size-3" />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
          <SmartLink href={tab.href} className="group mt-7 inline-flex items-center gap-1.5 font-semibold text-accent">
            {tab.more ?? <>More about {tab.label.toLowerCase()}</>}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </SmartLink>
        </div>

        {/* The 3D stack of screens. Screens behind the active one are decorative. */}
        <div className="stack relative min-w-0 pt-20">
          <div className="grid [transform-style:preserve-3d]">
            {tabs.map((t, i) => {
              const Mock = mocks[t.id]
              const offset = (i - active + tabs.length) % tabs.length
              return (
                <div
                  key={t.id}
                  aria-hidden={offset !== 0 || undefined}
                  inert={offset !== 0 ? '' : undefined}
                  className="stack-item col-start-1 row-start-1 min-w-0"
                  style={stackStyle(offset)}
                >
                  <Mock />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}
