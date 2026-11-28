import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { mainNav } from '@/content/nav'
import { cn } from '@/lib/cn'
import MegaMenu from './MegaMenu'
import { useI18n } from '@/hooks/useI18n'
import { useNavText } from '@/content/i18n/nav'

const itemClass =
  'inline-flex h-9 items-center gap-1 rounded-full px-3 text-[15px] font-medium text-muted transition-colors hover:bg-surface-2 hover:text-fg'

/** Desktop navigation: opens on click, keyboard, or mouse hover (not touch). */
export default function DesktopNav() {
  const { href } = useI18n()
  const tr = useNavText()
  const [openIndex, setOpenIndex] = useState(null)
  const navRef = useRef(null)
  const close = () => setOpenIndex(null)

  useEffect(() => {
    if (openIndex === null) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      navRef.current?.querySelector(`[data-menu-trigger="${openIndex}"]`)?.focus()
      setOpenIndex(null)
    }
    const onPointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) setOpenIndex(null)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [openIndex])

  const hoverOpen = (index) => (event) => {
    if (event.pointerType === 'mouse') setOpenIndex(index)
  }

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="hidden h-full lg:block"
      onPointerLeave={(event) => event.pointerType === 'mouse' && close()}
    >
      <ul className="flex h-full items-center gap-1">
        {mainNav.map((item, index) =>
          item.menu ? (
            <li key={item.label} className="flex h-full items-center" onPointerEnter={hoverOpen(index)}>
              <button
                type="button"
                data-menu-trigger={index}
                aria-expanded={openIndex === index}
                aria-controls={`mega-menu-${index}`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className={cn(itemClass, openIndex === index && 'bg-surface-2 text-fg')}
              >
                {tr(item.label)}
                <ChevronDown
                  aria-hidden="true"
                  className={cn('size-4 transition-transform', openIndex === index && 'rotate-180')}
                />
              </button>
              {openIndex === index && (
                <MegaMenu id={`mega-menu-${index}`} label={item.label} menu={item.menu} onNavigate={close} />
              )}
            </li>
          ) : (
            <li
              key={item.label}
              className="flex h-full items-center"
              onPointerEnter={(event) => event.pointerType === 'mouse' && close()}
            >
              <NavLink
                to={href(item.href)}
                className={({ isActive }) => cn(itemClass, isActive && 'text-fg')}
                onClick={close}
              >
                {tr(item.label)}
              </NavLink>
            </li>
          ),
        )}
      </ul>
    </nav>
  )
}
