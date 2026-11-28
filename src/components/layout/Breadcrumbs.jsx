import { ChevronRight } from 'lucide-react'
import SmartLink from '@/components/ui/SmartLink'
import { useI18n } from '@/hooks/useI18n'

/** `items`: [{ label, href? }]. The last item is the current page. */
export default function Breadcrumbs({ items }) {
  const { t } = useI18n()
  const trail = [{ label: t('common.home', 'Home'), href: '/' }, ...items]
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {trail.map((item, i) => {
          const last = i === trail.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {last || !item.href ? (
                <span aria-current={last ? 'page' : undefined} className="text-fg">
                  {item.label}
                </span>
              ) : (
                <SmartLink href={item.href} className="hover:text-fg">
                  {item.label}
                </SmartLink>
              )}
              {!last && <ChevronRight aria-hidden="true" className="size-3.5 text-faint" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
