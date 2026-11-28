import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

/** Accessible accordion. `items`: [{ question, answer }]. One panel open at a time, in one glass panel. */
export default function Accordion({ items, className, defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const baseId = useId()

  return (
    <div className={cn('glass divide-y divide-border rounded-card', className)}>
      {items.map((item, i) => {
        const open = openIndex === i
        const buttonId = `${baseId}-button-${i}`
        const panelId = `${baseId}-panel-${i}`
        return (
          <div key={item.question} className={cn('transition-colors duration-300', open && 'bg-accent-soft/40')}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-base font-semibold tracking-[-0.01em] transition-colors hover:text-accent sm:px-7 sm:text-[17px]"
              >
                {item.question}
                <ChevronDown aria-hidden="true" className={cn('size-5 shrink-0 text-muted transition-transform duration-500 ease-[var(--ease)]', open && 'rotate-180 text-accent')} />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="animate-panel px-5 pb-6 leading-relaxed text-muted sm:px-7">
              {item.answer}
            </div>
          </div>
        )
      })}
    </div>
  )
}
