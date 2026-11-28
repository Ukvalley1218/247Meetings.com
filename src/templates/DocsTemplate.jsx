import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ThumbsDown, ThumbsUp } from 'lucide-react'
import ArticleToc from '@/components/article/ArticleToc'
import DocsSearch from '@/components/docs/DocsSearch'
import { docsComponents } from '@/components/docs/docsComponents'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import Container from '@/components/layout/Container'
import JsonLd from '@/components/layout/JsonLd'
import Badge from '@/components/ui/Badge'
import SmartLink from '@/components/ui/SmartLink'
import { docsPages, docsSections, loadDoc } from '@/content/docs'
import PageMeta from '@/components/layout/PageMeta'
import { submitForm } from '@/lib/forms'
import { breadcrumbJsonLd } from '@/lib/seo'
import { cn } from '@/lib/cn'

function Sidebar({ current }) {
  return (
    <nav aria-label="Docs">
      {docsSections.map((section) => (
        <div key={section.title} className="mb-6">
          <p className="mb-2 px-3 text-xs font-semibold text-faint">{section.title}</p>
          <ul className="space-y-0.5">
            {section.pages.map((page) => {
              const active = page.href === current.href
              return (
                <li key={page.href}>
                  <SmartLink
                    href={page.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors',
                      active ? 'bg-accent-soft font-semibold text-accent' : 'text-muted hover:bg-surface-2 hover:text-fg',
                    )}
                  >
                    {page.title}
                    {page.badge && (
                      <Badge tone="warn" className="px-1.5 text-[10px]">
                        {page.badge}
                      </Badge>
                    )}
                  </SmartLink>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function Helpful({ page }) {
  const [answer, setAnswer] = useState(null)
  const send = (value) => {
    setAnswer(value)
    submitForm('docs-feedback', { page: page.href, helpful: value })
  }
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-card border border-border bg-surface px-5 py-4">
      {answer === null ? (
        <>
          <p className="flex-1 font-medium">Was this page helpful?</p>
          <button type="button" onClick={() => send('yes')} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-semibold hover:border-accent-line hover:text-accent">
            <ThumbsUp aria-hidden="true" className="size-4" /> Yes
          </button>
          <button type="button" onClick={() => send('no')} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-semibold hover:border-accent-line hover:text-accent">
            <ThumbsDown aria-hidden="true" className="size-4" /> No
          </button>
        </>
      ) : (
        <p role="status" className="font-medium text-ok-text">
          Thanks for the feedback.{' '}
          {answer === 'no' && (
            <SmartLink href="/contact" className="text-accent underline">
              Tell us what was missing
            </SmartLink>
          )}
        </p>
      )}
    </div>
  )
}

/**
 * T12 · Docs (WEBSITE_SPEC.md §6): sidebar · content · on-page TOC · prev/next ·
 * "Was this helpful?" · copy buttons on code · search (⌘K).
 */
export default function DocsTemplate({ page, initialModule }) {
  const [mod, setMod] = useState(initialModule)
  const bodyRef = useRef(null)
  const pageMeta = { title: `${page.title} | 247Meetings docs`, description: page.description }

  useEffect(() => {
    if (initialModule) return
    let alive = true
    setMod(undefined)
    loadDoc(page.file).then((m) => alive && setMod(m))
    return () => {
      alive = false
    }
  }, [page.file, initialModule])

  const index = docsPages.findIndex((p) => p.href === page.href)
  const prev = docsPages[index - 1]
  const next = docsPages[index + 1]
  const Body = mod?.default

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'Docs', href: '/docs' },
          ...(page.href !== '/docs' ? [{ label: page.title, href: page.href }] : []),
        ])}
      />
      <Container className="py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_200px] xl:gap-12">
          <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
            <DocsSearch />
            <details className="group mt-4 rounded-card border border-border bg-surface p-3 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-1 font-semibold [&::-webkit-details-marker]:hidden">
                Docs menu
                <ChevronDown aria-hidden="true" className="size-5 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4">
                <Sidebar current={page} />
              </div>
            </details>
            <div className="mt-6 hidden lg:block">
              <Sidebar current={page} />
            </div>
          </aside>

          <div className="min-w-0">
            <Breadcrumbs items={page.href === '/docs' ? [{ label: 'Docs' }] : [{ label: 'Docs', href: '/docs' }, { label: page.title }]} />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <h1 className="text-[2rem] font-semibold tracking-[-0.045em] lg:text-[2.5rem]">{page.title}</h1>
              {page.badge && <Badge tone="warn">{page.badge}</Badge>}
            </div>
            <p className="mt-2 text-lg text-muted">{page.description}</p>

            <div className="mt-8 xl:hidden">{Body && <ArticleToc key={`m-${page.file}`} containerRef={bodyRef} />}</div>

            <article ref={bodyRef} className="prose-article mt-8 max-w-[760px]">
              {Body ? (
                <Body components={docsComponents} />
              ) : mod === null ? (
                <p className="text-muted">This page is being written.</p>
              ) : (
                <div className="space-y-3" aria-busy="true">
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="h-4 animate-pulse rounded bg-surface-2" style={{ width: `${60 + ((i * 17) % 35)}%` }} />
                  ))}
                </div>
              )}
            </article>

            <div className="mt-12 max-w-[760px] space-y-6">
              <Helpful key={page.href} page={page} />
              <nav aria-label="Previous and next pages" className="grid gap-3 sm:grid-cols-2">
                {prev ? (
                  <SmartLink href={prev.href} className="group rounded-card border border-border p-4 transition-colors hover:border-accent-line">
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <ChevronLeft aria-hidden="true" className="size-4" /> Previous
                    </span>
                    <span className="mt-1 block font-semibold group-hover:text-accent">{prev.title}</span>
                  </SmartLink>
                ) : (
                  <span />
                )}
                {next && (
                  <SmartLink href={next.href} className="group rounded-card border border-border p-4 text-right transition-colors hover:border-accent-line">
                    <span className="flex items-center justify-end gap-1 text-xs text-muted">
                      Next <ChevronRight aria-hidden="true" className="size-4" />
                    </span>
                    <span className="mt-1 block font-semibold group-hover:text-accent">{next.title}</span>
                  </SmartLink>
                )}
              </nav>
            </div>
          </div>

          <div className="hidden xl:block">
            <div className="sticky top-24">{Body && <ArticleToc key={`d-${page.file}`} containerRef={bodyRef} />}</div>
          </div>
        </div>
      </Container>
    </>
  )
}
