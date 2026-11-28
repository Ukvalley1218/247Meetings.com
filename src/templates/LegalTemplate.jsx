import { useEffect, useRef, useState } from 'react'
import { Printer } from 'lucide-react'
import ArticleToc from '@/components/article/ArticleToc'
import { mdxComponents } from '@/components/article/mdxComponents'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import Container from '@/components/layout/Container'
import JsonLd from '@/components/layout/JsonLd'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import { loadLegal } from '@/content/legal'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd } from '@/lib/seo'

/** T13 · Legal (WEBSITE_SPEC.md §6): last-updated date · sticky TOC · plain prose · print stylesheet. */
export default function LegalTemplate({ page, initialModule }) {
  const [mod, setMod] = useState(initialModule)
  const bodyRef = useRef(null)
  const pageMeta = { title: `${page.title} | 247Meetings`, description: page.description }

  useEffect(() => {
    if (initialModule) return
    let alive = true
    loadLegal(page.slug).then((m) => alive && setMod(m))
    return () => {
      alive = false
    }
  }, [page.slug, initialModule])

  const Body = mod?.default

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: page.title, href: `/${page.slug}` },
        ])}
      />
      <Container className="py-8 lg:py-12">
        <Breadcrumbs items={[{ label: 'Legal' }, { label: page.title }]} />
        <header className="mt-8 max-w-3xl">
          <h1 className="text-[2.25rem] font-semibold tracking-[-0.045em] lg:text-[2.75rem]">{page.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span>Last updated: {page.lastUpdated}</span>
            {page.placeholder && <PlaceholderTag label="Draft, needs counsel" />}
            <button type="button" onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
              <Printer aria-hidden="true" className="size-4" /> Print
            </button>
          </div>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
          <div className="min-w-0">
            <div className="no-print mb-8 lg:hidden">{Body && <ArticleToc key={`m-${page.slug}`} containerRef={bodyRef} />}</div>
            <article ref={bodyRef} className="prose-article max-w-[720px]" data-placeholder={page.placeholder || undefined}>
              {Body ? <Body components={mdxComponents} /> : mod === null ? <p className="text-muted">This document is being prepared.</p> : <p className="text-muted">Loading…</p>}
            </article>
          </div>
          <div className="no-print hidden lg:block">
            <div className="sticky top-24">{Body && <ArticleToc key={`d-${page.slug}`} containerRef={bodyRef} />}</div>
          </div>
        </div>
      </Container>
    </>
  )
}
