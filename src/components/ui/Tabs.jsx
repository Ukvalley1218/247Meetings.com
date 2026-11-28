import { useId, useRef, useState } from 'react'
import { cn } from '@/lib/cn'

/**
 * Accessible tabs (WAI-ARIA pattern: arrow keys, Home/End, roving tabindex).
 * `tabs`: [{ id, label, icon?, content }]
 */
export default function Tabs({ tabs, label, className }) {
  const [activeId, setActiveId] = useState(tabs[0].id)
  const baseId = useId()
  const tabRefs = useRef({})

  const select = (index) => {
    const id = tabs[index].id
    setActiveId(id)
    tabRefs.current[id]?.focus()
  }

  const onKeyDown = (event, index) => {
    const last = tabs.length - 1
    const keyMap = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    if (!(event.key in keyMap)) return
    event.preventDefault()
    select(keyMap[event.key])
  }

  const active = tabs.find((tab) => tab.id === activeId)

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:justify-center md:px-0"
      >
        {tabs.map((tab, i) => {
          const selected = tab.id === activeId
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors',
                selected
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-border bg-surface text-muted hover:border-border-strong hover:text-fg',
              )}
            >
              {Icon && <Icon aria-hidden="true" className="size-4" />}
              {tab.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-${active.id}`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
        tabIndex={0}
        className="mt-8 rounded-card"
      >
        {/* Re-keyed per tab so the panel animates in on every switch. */}
        <div key={active.id} className="animate-panel">
          {active.content}
        </div>
      </div>
    </div>
  )
}
