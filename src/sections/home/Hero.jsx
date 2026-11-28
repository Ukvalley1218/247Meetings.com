import { ArrowRight, Check } from 'lucide-react'
import Container from '@/components/layout/Container'
import PipelineScene from '@/components/mocks/PipelineScene'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import { hero } from '@/content/home'
import { site } from '@/content/site'

const delay = (s) => ({ animationDelay: `${s}s` })

/** Home hero: copy comes into focus while the 3D pipeline assembles beside it (starting animation). */
export default function Hero() {
  return (
    <section className="sky relative -mt-[76px] overflow-hidden pt-[76px]">
      <Container className="relative grid items-center gap-12 pb-16 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-6 lg:pb-20 lg:pt-10">
        <div className="min-w-0">
          <div className="enter" style={delay(0.1)}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </div>
          <h1 className="enter mt-6 text-balance text-[2.625rem] leading-[1.02] font-extrabold tracking-[-0.045em] sm:text-[3.25rem] xl:text-[4rem]" style={delay(0.2)}>
            {hero.title}
          </h1>
          <p className="enter mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted" style={delay(0.4)}>
            {hero.description}
          </p>
          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={delay(0.55)}>
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              Book a demo
            </Button>
            <Button href={site.startFreeUrl} size="lg" variant="secondary">
              Start free
            </Button>
          </div>
          <ul className="mt-8 grid gap-2.5 text-[15px] text-muted">
            {hero.points.map((point, i) => (
              <li key={point} className="enter flex items-center gap-2.5" style={delay(0.7 + i * 0.1)}>
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Check aria-hidden="true" className="size-3" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <PipelineScene />
        </div>
      </Container>
    </section>
  )
}
