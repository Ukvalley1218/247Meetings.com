import { Suspense, useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { DEFAULT_LOCALE, localeFromPath, localizedPath, OTHER_LOCALES } from '@/lib/i18n'
import Backdrop from '@/sections/home/control/Backdrop'
import AnnouncementBar from './AnnouncementBar'
import BackToTop from './BackToTop'
import CookieBanner from './CookieBanner'
import Footer from './Footer'
import Header from './Header'
import ScrollManager from './ScrollManager'
import SkipLink from './SkipLink'

function PageFallback() {
  return <div className="min-h-[60vh]" aria-busy="true" />
}

export default function Layout() {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  // The whole site is the "24/7 control room" theme (dark night-navy + amber); there is no
  // light/dark switch, so the brand looks the same on every page and nothing flashes.

  // Keep the language across pages: the picker saves the choice in localStorage ('lang').
  // When a visitor who chose a language follows an English link (nav, footer, body link),
  // send them to the same page in that language. Untranslated pages stay in English.
  useEffect(() => {
    if (localeFromPath(pathname) !== DEFAULT_LOCALE) return
    let saved = null
    try {
      saved = localStorage.getItem('lang')
    } catch {
      // Storage blocked: no saved language, so the page stays as the URL says.
    }
    if (!OTHER_LOCALES.includes(saved)) return
    const target = localizedPath(pathname, saved)
    if (target === pathname) return
    navigate(`${target}${search}${hash}`, { replace: true })
  }, [pathname, search, hash, navigate])

  return (
    <div lang={localeFromPath(pathname)} className="control-room">
      <Backdrop />
      <SkipLink />
      <ScrollManager />
      <AnnouncementBar />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <CookieBanner />
    </div>
  )
}
