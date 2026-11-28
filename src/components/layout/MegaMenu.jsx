import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import SmartLink from '@/components/ui/SmartLink'
import { cn } from '@/lib/cn'
import Container from './Container'
import { useNavText } from '@/content/i18n/nav'

/** Footer links under a menu ("Product overview", "How it works"). */
function MenuFooter({ links, onNavigate, className }) {
  const tr = useNavText()
  if (!links) return null
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {links.map((link) => (
        <SmartLink
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          {tr(link.label)}
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </SmartLink>
      ))}
    </div>
  )
}

/**
 * Two-step menu: groups on the left (icon, name, one line); hovering, focusing or clicking a
 * group shows its pages on the right as cards. Every page link stays a real link, and all
 * groups' links are in the DOM order a keyboard user expects (group button, then its cards).
 */
function SplitMenu({ id, label, menu, onNavigate }) {
  const tr = useNavText()
  const [active, setActive] = useState(0)
  const hoverTimer = useRef(0)
  const group = menu.columns[active]
  // Hover intent: switch groups only when the pointer rests on one, so moving diagonally
  // from the list to a card does not flip through the groups in between.
  const hoverTo = (i) => {
    clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setActive(i), 120)
  }
  useEffect(() => () => clearTimeout(hoverTimer.current), [])
  const GroupIcon = group.icon

  return (
    <div id={id} className="menu-in absolute inset-x-0 top-full pt-2">
      <Container>
        <nav aria-label={label} className="glass grid grid-cols-[17rem_minmax(0,1fr)] overflow-hidden rounded-[24px] bg-surface">
          {/* Left: groups */}
          <div className="flex flex-col justify-between border-r border-border bg-surface-2/40 p-3">
            <ul className="space-y-1">
              {menu.columns.map((column, i) => {
                const Icon = column.icon
                const on = i === active
                return (
                  <li key={column.title}>
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls={`${id}-panel`}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && hoverTo(i)}
                      onPointerLeave={() => clearTimeout(hoverTimer.current)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors duration-200',
                        on ? 'bg-surface text-fg shadow-soft' : 'text-muted hover:bg-surface/60 hover:text-fg',
                      )}
                    >
                      {Icon && (
                        <span
                          className={cn(
                            'grid size-9 shrink-0 place-items-center rounded-xl border transition-colors',
                            on ? 'border-accent bg-accent text-on-accent' : 'border-border-strong text-muted',
                          )}
                        >
                          <Icon aria-hidden="true" className="size-4" />
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">{tr(column.title)}</span>
                        {column.description && <span className="block truncate text-xs text-muted">{tr(column.description)}</span>}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <MenuFooter links={menu.footer} onNavigate={onNavigate} className="mt-4 border-t border-border px-3 pt-4 pb-1" />
          </div>

          {/* Right: the active group's pages as cards */}
          <div id={`${id}-panel`} className="p-5">
            <div className="mb-4 flex items-baseline gap-3">
              <p className="text-sm font-semibold text-fg">{tr(group.title)}</p>
              {group.description && <p className="text-sm text-muted">{tr(group.description)}</p>}
            </div>
            <ul key={group.title} className="animate-panel grid grid-cols-2 gap-2.5 xl:grid-cols-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <SmartLink
                    href={link.href}
                    onClick={onNavigate}
                    className="group flex h-full items-start gap-3 rounded-2xl border border-border bg-surface/50 p-3.5 transition-[border-color,background-color,translate] duration-300 ease-[var(--ease)] hover:-translate-y-0.5 hover:border-accent-line hover:bg-surface"
                  >
                    {GroupIcon && (
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                        <GroupIcon aria-hidden="true" className="size-4" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-fg">
                        {tr(link.label)}
                        {link.badge && <Badge tone="accent">{tr(link.badge)}</Badge>}
                      </span>
                      {link.title && <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted">{tr(link.title)}</span>}
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-faint transition-colors group-hover:text-accent" />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </Container>
    </div>
  )
}

/** Classic column menu (used by Resources). */
function ColumnsMenu({ id, label, menu, onNavigate }) {
  const tr = useNavText()
  const gridTemplateColumns = menu.columns.map((column) => `${column.span ?? 1}fr`).join(' ')
  return (
    <div id={id} className="menu-in absolute inset-x-0 top-full pt-2">
      <Container>
        <div className="glass rounded-[24px] bg-surface px-6">
          <nav aria-label={label} className="grid gap-8 py-7" style={{ gridTemplateColumns }}>
            {menu.columns.map((column) => (
              <div key={column.title}>
                <p className="mb-3 text-xs font-semibold text-faint">{tr(column.title)}</p>
                <ul className={cn('grid gap-x-6 gap-y-1', column.span === 2 && 'grid-cols-2')}>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <SmartLink
                        href={link.href}
                        onClick={onNavigate}
                        className="-mx-2 flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-fg transition-colors hover:bg-surface-2 hover:text-accent"
                      >
                        {tr(link.label)}
                        {link.badge && <Badge tone="accent">{tr(link.badge)}</Badge>}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          {menu.footer && <MenuFooter links={menu.footer} onNavigate={onNavigate} className="flex-row gap-x-6 border-t border-border py-4" />}
        </div>
      </Container>
    </div>
  )
}

/** Desktop dropdown panel below the nav bar: split (groups → cards) or classic columns. */
export default function MegaMenu(props) {
  return props.menu.layout === 'split' ? <SplitMenu {...props} /> : <ColumnsMenu {...props} />
}
