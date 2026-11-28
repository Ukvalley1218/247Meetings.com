import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import NewsletterForm from '@/components/forms/NewsletterForm'
import PostCard from '@/components/article/PostCard'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import Reveal from '@/components/marketing/Reveal'
import SmartLink from '@/components/ui/SmartLink'
import { blogCategories, posts } from '@/content/blog'
import PageMeta from '@/components/layout/PageMeta'
import { cn } from '@/lib/cn'
import { breadcrumbJsonLd } from '@/lib/seo'

const PAGE_SIZE = 12

/**
 * T9 · Blog index (P071) and category pages (P073): featured post · category
 * filter · grid paginated 12 per page (?page=2) · newsletter capture.
 * `categoryId` set → category page (no featured post).
 */
export default function BlogIndexPage({ categoryId }) {
  const category = blogCategories.find((c) => c.id === categoryId)
  const [params] = useSearchParams()

  const pageMeta = 
    category
      ? { title: `${category.label} articles | 247Meetings blog`, description: `Articles about ${category.label.toLowerCase()} for teams running outbound email.` }
      : { title: 'Blog: cold email, deliverability and AI | 247Meetings', description: 'Practical articles on cold email, deliverability, follow-up, reply handling, booking meetings and AI in sales.' }

  const sorted = [...posts].sort((a, b) => b.published.localeCompare(a.published))
  const featured = !category ? (sorted.find((p) => p.featured) ?? sorted[0]) : null
  const list = sorted.filter((p) => (category ? p.category === category.id : p !== featured))

  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE))
  const page = Math.min(pageCount, Math.max(1, Number(params.get('page')) || 1))
  const pageItems = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const basePath = category ? `/blog/category/${category.id}` : '/blog'

  const crumbs = category ? [{ label: 'Blog', href: '/blog' }, { label: category.label }] : [{ label: 'Blog' }]

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          ...(category ? [{ label: category.label, href: basePath }] : []),
        ])}
      />

      <PageHero
        align="center"
        breadcrumbs={crumbs}
        title={category ? category.label : 'The 247Meetings blog'}
        description={
          category
            ? `Everything we have written about ${category.label.toLowerCase()}.`
            : 'Practical, honest articles on cold email, deliverability, follow-up, replies, booking meetings and AI in sales.'
        }
      >
        <nav aria-label="Blog categories" className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:justify-center">
          {[{ id: null, label: 'All' }, ...blogCategories].map((c) => {
            const active = (c.id ?? null) === (categoryId ?? null)
            return (
              <SmartLink
                key={c.label}
                href={c.id ? `/blog/category/${c.id}` : '/blog'}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex h-10 shrink-0 items-center rounded-full border px-4 text-sm font-semibold transition-colors',
                  active ? 'border-accent bg-accent text-on-accent' : 'border-border bg-surface text-muted hover:border-border-strong hover:text-fg',
                )}
              >
                {c.label}
              </SmartLink>
            )
          })}
        </nav>
      </PageHero>

      <Section>
        {featured && page === 1 && (
          <Reveal className="mb-12">
            <p className="mb-4 text-sm font-semibold text-accent">Featured</p>
            <PostCard post={featured} large />
          </Reveal>
        )}

        <h2 className="sr-only">{category ? `${category.label} articles` : 'Latest articles'}</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={(i % 3) * 80}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </ul>

        {pageCount > 1 && (
          <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
            {page > 1 && (
              <SmartLink href={`${basePath}?page=${page - 1}`} className="inline-flex h-10 items-center gap-1 rounded-full border border-border px-4 text-sm font-semibold hover:bg-surface-2">
                <ChevronLeft aria-hidden="true" className="size-4" /> Previous
              </SmartLink>
            )}
            <span className="px-3 text-sm text-muted">
              Page {page} of {pageCount}
            </span>
            {page < pageCount && (
              <SmartLink href={`${basePath}?page=${page + 1}`} className="inline-flex h-10 items-center gap-1 rounded-full border border-border px-4 text-sm font-semibold hover:bg-surface-2">
                Next <ChevronRight aria-hidden="true" className="size-4" />
              </SmartLink>
            )}
          </nav>
        )}
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.045em]">Get new articles by email</h2>
          <p className="mt-3 text-muted">One email a month with our latest writing on outbound. Unsubscribe any time.</p>
          <div className="mx-auto mt-6 max-w-md text-left">
            <NewsletterForm />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
