import Breadcrumbs from '@/components/layout/Breadcrumbs'
import Container from '@/components/layout/Container'
import { cn } from '@/lib/cn'

/** Top of every inner page: breadcrumbs, optional badge, H1 and lead text. */
export default function PageHero({ breadcrumbs, badge, title, description, align = 'left', children }) {
  const centered = align === 'center'
  return (
    <section className="sky relative overflow-hidden">
      <Container className="relative pb-14 pt-8 lg:pb-20 lg:pt-12">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className={cn('mt-8 max-w-4xl lg:mt-14', centered && 'mx-auto text-center')}>
          {badge && <div className="enter mb-5">{badge}</div>}
          <h1 className="enter text-balance text-[2.5rem] font-bold leading-[1.02] tracking-[-0.04em] sm:text-[3.25rem] lg:text-[4rem]">
            {title}
          </h1>
          {description && <p className="enter mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted [animation-delay:.25s] lg:text-xl">{description}</p>}
          {children}
        </div>
      </Container>
    </section>
  )
}
