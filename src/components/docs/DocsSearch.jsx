import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { CornerDownLeft, Search } from 'lucide-react'
import { docsPages } from '@/content/docs'
import { cn } from '@/lib/cn'

/** Docs search with a ⌘K / Ctrl+K shortcut (WEBSITE_SPEC.md §6 T12). Searches titles and descriptions. */
export default function DocsSearch() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return docsPages.filter((p) => !q || `${p.title} ${p.description} ${p.section}`.toLowerCase().includes(q))
  }, [query])

  const go = (page) => {
    setOpen(false)
    setQuery('')
    navigate(page.href)
  }

  const [isMac, setIsMac] = useState(false)
  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), [])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-10 w-full items-center gap-2 rounded-full border border-border-strong bg-surface px-4 text-sm text-muted transition-colors hover:border-accent-line"
      >
        <Search aria-hidden="true" className="size-4" />
        <span className="flex-1 text-left">Search docs</span>
        <kbd className="rounded border border-border bg-surface-2 px-1.5 font-mono text-xs">{isMac ? '⌘' : 'Ctrl'} K</kbd>
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 p-4 pt-[12vh]" onClick={() => setOpen(false)}>
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Search docs"
              className="menu-in w-full max-w-xl overflow-hidden rounded-[16px] border border-border bg-surface shadow-pop"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-border px-4">
                <Search aria-hidden="true" className="size-5 text-faint" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setActive(0)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault()
                      setActive((a) => Math.min(a + 1, results.length - 1))
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault()
                      setActive((a) => Math.max(a - 1, 0))
                    } else if (e.key === 'Enter' && results[active]) {
                      go(results[active])
                    }
                  }}
                  placeholder="Search docs"
                  aria-label="Search docs"
                  className="h-14 flex-1 bg-transparent text-[15px] focus:outline-none"
                />
                <kbd className="rounded border border-border bg-surface-2 px-1.5 font-mono text-xs text-muted">Esc</kbd>
              </div>
              <ul role="listbox" aria-label="Results" className="max-h-80 overflow-y-auto p-2">
                {results.map((page, i) => (
                  <li key={page.href} role="option" aria-selected={i === active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(page)}
                      className={cn('flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left', i === active && 'bg-accent-soft')}
                    >
                      <div className="min-w-0 flex-1">
                        <p className={cn('text-sm font-semibold', i === active && 'text-accent')}>{page.title}</p>
                        <p className="truncate text-xs text-muted">{page.description}</p>
                      </div>
                      {i === active && <CornerDownLeft aria-hidden="true" className="size-4 text-accent" />}
                    </button>
                  </li>
                ))}
                {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No pages match.</li>}
              </ul>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
