import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * Table of contents built from the article's h2 headings after render,
 * with the current section highlighted as you scroll.
 */
export default function ArticleToc({ containerRef }) {
  const [headings, setHeadings] = useState([])
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const nodes = [...container.querySelectorAll('h2[id]')]
    setHeadings(nodes.map((node) => ({ id: node.id, text: node.textContent })))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-90px 0px -65% 0px' },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [containerRef])

  if (headings.length === 0) return null

  const list = (
    <ol className="space-y-1 border-l border-border">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className={cn(
              '-ml-px block border-l-2 py-1 pl-4 text-sm leading-snug transition-colors',
              activeId === h.id ? 'border-accent font-semibold text-accent' : 'border-transparent text-muted hover:text-fg',
            )}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <>
      {/* Mobile and tablet: collapsible */}
      <details className="group rounded-card border border-border bg-surface p-4 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown aria-hidden="true" className="size-5 text-muted transition-transform group-open:rotate-180" />
        </summary>
        <nav aria-label="Table of contents" className="mt-4">
          {list}
        </nav>
      </details>

      {/* Desktop: sticky sidebar */}
      <nav aria-label="Table of contents" className="hidden lg:block">
        <p className="mb-3 text-xs font-semibold text-faint">On this page</p>
        {list}
      </nav>
    </>
  )
}
