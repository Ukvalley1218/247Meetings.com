import Container from '@/components/layout/Container'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import { customerLogos } from '@/content/testimonials'
import { useHomeText } from '@/content/i18n/home'

/** Social proof: a quiet glass shelf of customer names. SAMPLE names until real, approved logos exist. */
export default function LogoStrip() {
  const { logoStrip: text } = useHomeText()
  return (
    <section aria-label={text.ariaLabel} className="py-6" data-placeholder>
      <Container>
        <div className="glass flex flex-col items-center gap-4 rounded-[22px] px-6 py-5 lg:flex-row lg:justify-between">
          <p className="flex shrink-0 items-center gap-2 text-sm font-medium text-muted">
            {text.title}
            <PlaceholderTag label="Sample" />
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:justify-end">
            {customerLogos.map((logo) => (
              <li key={logo.name} className="font-display text-lg font-bold tracking-[-0.03em] text-faint transition-colors hover:text-fg">
                {logo.name}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
