import Breadcrumbs from '@/components/layout/Breadcrumbs'
import Container from '@/components/layout/Container'
import Badge from '@/components/ui/Badge'

/**
 * Two-column hero for inner pages: breadcrumbs, H1, lead and actions on the
 * left, a product visual on the right. Used by feature, integration, solution
 * and other templates.
 */
export default function SplitHero({ breadcrumbs, eyebrow, badge, title, description, actions, visual, children }) {
  return (
    <section className="sky relative overflow-hidden">

      <Container className="relative pb-16 pt-8 lg:pb-24 lg:pt-12">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className="mt-8 grid items-center gap-12 lg:mt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="enter min-w-0">
            {(eyebrow || badge) && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {eyebrow && <Badge tone="accent">{eyebrow}</Badge>}
                {badge}
              </div>
            )}
            <h1 className="text-balance text-[2.5rem] font-bold leading-[1.02] tracking-[-0.04em] sm:text-[3rem] lg:text-[3.5rem]">
              {title}
            </h1>
            {description && <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted">{description}</p>}
            {children}
            {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
          </div>
          {visual && (
            <div className="enter-pop min-w-0 [perspective:1600px]" style={{ animationDelay: '200ms' }}>
              <div className="transition-transform duration-700 ease-[var(--ease)] lg:[transform:rotateY(-9deg)_rotateX(4deg)] lg:hover:[transform:none]">{visual}</div>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
