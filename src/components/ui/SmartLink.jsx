import { Link } from 'react-router-dom'
import { useI18n } from '@/hooks/useI18n'

const EXTERNAL = /^(https?:|mailto:|tel:)/

/**
 * Uses React Router for internal paths and a plain <a> for external URLs.
 * Internal paths stay in the current language: on /de pages, "/pricing" becomes "/de/pricing"
 * when that page is translated (otherwise it stays English, so nothing breaks).
 */
export default function SmartLink({ href, children, ...props }) {
  const { href: localize } = useI18n()
  if (EXTERNAL.test(href)) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }
  return (
    <Link to={typeof href === 'string' && href.startsWith('/') ? localize(href) : href} {...props}>
      {children}
    </Link>
  )
}
