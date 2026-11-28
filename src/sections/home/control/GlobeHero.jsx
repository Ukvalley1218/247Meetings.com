import { ArrowRight } from 'lucide-react'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import { hero } from '@/content/home'
import { site } from '@/content/site'
import GlobeStage from './globe/GlobeStage'
import { TONES } from './globe/labels'
import { useI18n } from '@/hooks/useI18n'
import { useHomeText } from '@/content/i18n/home'

const delay = (s) => ({ animationDelay: `${s}s` })

/** Legend dots, in the order of `globe.legend` in the home text. */
const LEGEND = ['sent', 'reply', 'booked']

/**
 * Home hero for the 24/7 control room: the copy on the left, and a live three.js globe on the
 * right where every email lands at 09:42 in the lead's own time zone. The globe is lazy-loaded
 * (see globe/GlobeStage.jsx) and falls back to a static SVG globe in the same box.
 */
export default function GlobeHero() {
  const { t } = useI18n()
  const { globe: text } = useHomeText()
  return (
    <section aria-labelledby="hero-title" className="relative isolate -mt-[76px] overflow-hidden pt-[76px]">
      <div aria-hidden="true" className="cr-grid absolute inset-0 -z-10 [mask-image:radial-gradient(80%_70%_at_70%_40%,black,transparent)]" />
      <div
        aria-hidden="true"
        className="absolute -right-[20%] top-0 -z-10 h-[70%] w-[80%] bg-[radial-gradient(closest-side,rgba(255,160,40,0.16),transparent)] lg:-right-[5%] lg:w-[60%]"
      />
      <Container className="relative grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8 lg:pb-24 lg:pt-14">
        <div className="min-w-0">
          <h1
            id="hero-title"
            className="font-display enter text-balance text-[2.25rem] leading-[1.08] font-semibold tracking-[-0.02em] text-fg sm:text-[3rem] xl:text-[3.75rem]"
            style={delay(0.2)}
          >
            {t('hero.title', hero.title)}
          </h1>
          <p className="enter mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted" style={delay(0.35)}>
            {t('hero.description', hero.description)}
          </p>
          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={delay(0.5)}>
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              {t('cta.bookDemo', 'Book a demo')}
            </Button>
            <Button href={site.startFreeUrl} size="lg" variant="secondary">
              {t('cta.startFree', 'Start free')}
            </Button>
          </div>
        </div>

        <div className="enter min-w-0" style={delay(0.3)}>
          <p className="sr-only">{text.srDescription}</p>
          <div className="relative mx-auto w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[620px]">
            <GlobeStage />
            <div aria-hidden="true" className="glass absolute left-0 top-[4%] hidden rounded-2xl px-3.5 py-2.5 sm:block">
              <p className="font-display text-[1.375rem] leading-none font-extrabold tracking-[-0.03em] text-fg tabular-nums">09:42</p>
              <p className="mt-1 text-xs font-medium text-muted">{text.timeCaption}</p>
            </div>
          </div>
          <ul aria-hidden="true" className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-muted">
            {LEGEND.map((tone, i) => (
              <li key={tone} className="flex items-center gap-2">
                <span className="size-2 rounded-full" style={{ backgroundColor: TONES[tone], boxShadow: `0 0 10px ${TONES[tone]}` }} />
                {text.legend[i]}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
