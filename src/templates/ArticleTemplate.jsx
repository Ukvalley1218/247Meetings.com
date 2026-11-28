import { useEffect, useRef, useState } from 'react'
import { BookOpen, CalendarDays, Clock, UserRound } from 'lucide-react'
import ArticleToc from '@/components/article/ArticleToc'
import { mdxComponents } from '@/components/article/mdxComponents'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import Container from '@/components/layout/Container'
import JsonLd from '@/components/layout/JsonLd'
import CtaBand from '@/components/marketing/CtaBand'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Badge from '@/components/ui/Badge'
import { authors } from '@/content/articles/authors'
import PageMeta from '@/components/layout/PageMeta'
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/seo'

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

/**
 * T10 · Article (WEBSITE_SPEC.md §6): title, author, date, read time · sticky TOC ·
 * MDX body (inline CTA placed after section 2) · author box · related · CTA band.
 * Used for guides and blog posts. `entry` is the metadata; `load` resolves the MDX module.
 * `relatedEntries`: [{ label, title, href }]
 */
export default function ArticleTemplate({ entry, section, load, relatedEntries = [], initialModule }) {
  // undefined = loading, null = body file missing, object = loaded MDX module
  const [mod, setMod] = useState(initialModule)
  const bodyRef = useRef(null)
  const author = authors[entry.author]
  const path = `${section.href}/${entry.slug}`

  const pageMeta = { title: entry.metaTitle ?? `${entry.title} | 247Meetings`, description: entry.description }

  useEffect(() => {
    if (initialModule) return
    let alive = true
    load(entry.slug).then((m) => alive && setMod(m))
    return () => {
      alive = false
    }
  }, [entry.slug, load, initialModule])

  const Body = mod?.default
  const readingTime = mod?.frontmatter?.readingTime
  const missing = mod === null

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          articleJsonLd({ title: entry.title, description: entry.description, path, published: entry.published, authorName: author.name }),
          breadcrumbJsonLd([
            { label: 'Home', href: '/' },
            { label: section.label, href: section.href },
            { label: entry.title, href: path },
          ]),
        ]}
      />

      <header className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,var(--accent-soft),transparent)]" />
        <Container className="relative pb-12 pt-8 lg:pb-16 lg:pt-12">
          <Breadcrumbs items={[{ label: section.label, href: section.href }, { label: entry.title }]} />
          <div className="enter mx-auto mt-10 max-w-3xl text-center">
            <Badge tone="accent">
              <BookOpen aria-hidden="true" className="size-3.5" />
              {entry.category}
            </Badge>
            <h1 className="mt-5 text-balance text-[2.25rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem] lg:text-[3.25rem]">
              {entry.title}
            </h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{entry.description}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <UserRound aria-hidden="true" className="size-4" />
                {author.name}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays aria-hidden="true" className="size-4" />
                <time dateTime={entry.published}>{dateFormat.format(new Date(entry.published))}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-4" />
                {readingTime ? `${readingTime} min read` : '…'}
              </span>
            </div>
          </div>
        </Container>
      </header>

      <Container className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1080px] gap-10 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
          <div className="min-w-0">
            {Body ? (
              <>
                <div className="mb-8 lg:hidden">
                  <ArticleToc key={`m-${entry.slug}`} containerRef={bodyRef} />
                </div>
                <article ref={bodyRef} className="prose-article mx-auto max-w-[720px]">
                  <Body components={mdxComponents} />
                </article>
              </>
            ) : missing ? (
              <p className="mx-auto max-w-[720px] rounded-card border border-dashed border-border-strong p-8 text-center text-muted">
                This article is being written. Check back soon.
              </p>
            ) : (
              <div className="mx-auto max-w-[720px] space-y-4" aria-busy="true">
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className="h-4 animate-pulse rounded bg-surface-2" style={{ width: `${70 + ((i * 13) % 30)}%` }} />
                ))}
              </div>
            )}

            <aside className="mx-auto mt-14 flex max-w-[720px] gap-4 rounded-[16px] border border-border bg-surface p-6 shadow-card">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-lg font-semibold text-on-accent">247</span>
              <div>
                <p className="text-xs font-semibold text-faint">Written by</p>
                <p className="mt-0.5 text-lg font-bold">{author.name}</p>
                <p className="text-sm text-muted">{author.role}</p>
                <p className="mt-2 leading-relaxed text-muted">{author.bio}</p>
              </div>
            </aside>
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-24">{Body && <ArticleToc key={`d-${entry.slug}`} containerRef={bodyRef} />}</div>
          </div>
        </div>
      </Container>

      {relatedEntries.length > 0 && (
        <RelatedLinks
          eyebrow="Keep reading"
          title="Related reading"
          items={relatedEntries.map((item) => ({ ...item, icon: BookOpen }))}
          tone="muted"
        />
      )}
      <CtaBand />
    </>
  )
}
