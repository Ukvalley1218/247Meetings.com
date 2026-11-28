import { ArrowRight, Bot, CalendarCheck, PenLine, ShieldCheck } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import SmartLink from '@/components/ui/SmartLink'
import { spotlightHandlers } from '@/lib/spotlight'
import { cn } from '@/lib/cn'

const categoryIcons = {
  deliverability: ShieldCheck,
  outreach: PenLine,
  'replies-and-booking': CalendarCheck,
  ai: Bot,
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

/** Abstract cover (no stock photos, WEBSITE_SPEC.md §5): accent gradient + category icon. */
function Cover({ category, large }) {
  const Icon = categoryIcons[category] ?? PenLine
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden rounded-t-card border-b border-border bg-gradient-to-br from-accent-soft via-surface-2 to-surface',
        large ? 'aspect-[16/9] lg:aspect-auto lg:h-full lg:rounded-l-card lg:rounded-tr-none lg:border-b-0 lg:border-r' : 'aspect-[16/8]',
      )}
    >
      <div className="absolute -right-10 -top-10 size-40 rounded-full bg-accent/15 blur-2xl transition-transform duration-500 group-hover:scale-125" />
      <div className="absolute bottom-0 left-0 h-24 w-2/3 rounded-tr-full bg-accent/10" />
      <span className="absolute left-6 top-6 grid size-12 place-items-center rounded-[12px] bg-surface text-accent shadow-card transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
        <Icon className="size-6" />
      </span>
    </div>
  )
}

/** Blog post card. `large` renders the featured, side-by-side variant. */
export default function PostCard({ post, large = false }) {
  return (
    <SmartLink
      href={`/blog/${post.slug}`}
      className={cn(
        'spotlight group flex h-full flex-col rounded-card border border-border bg-surface shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line',
        large && 'lg:grid lg:grid-cols-[1.1fr_1fr]',
      )}
      {...spotlightHandlers}
    >
      <Cover category={post.category} large={large} />
      <div className={cn('flex flex-1 flex-col p-6', large && 'lg:p-10')}>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <Badge tone="accent">{post.categoryLabel}</Badge>
          <time dateTime={post.published}>{dateFormat.format(new Date(post.published))}</time>
        </div>
        <h3 className={cn('mt-4 font-bold leading-snug group-hover:text-accent', large ? 'text-2xl lg:text-[2rem]' : 'text-lg')}>{post.title}</h3>
        <p className={cn('mt-2 flex-1 leading-relaxed text-muted', large && 'lg:text-lg')}>{post.description}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          Read article
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </SmartLink>
  )
}
