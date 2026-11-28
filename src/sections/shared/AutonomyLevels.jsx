import { ArrowRight } from 'lucide-react'
import Section from '@/components/layout/Section'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import Card from '@/components/ui/Card'
import SmartLink from '@/components/ui/SmartLink'
import * as homeContent from '@/content/home'
import { useContent } from '@/content/i18n/registry'
import { useI18n } from '@/hooks/useI18n'

/**
 * Autonomy levels as four steps rising along a gently angled 3D track: each level sits a
 * step higher, from "review every email" to full autopilot.
 */
export default function AutonomyLevels() {
  const { autonomy } = useContent('home', homeContent)
  const { t } = useI18n()
  return (
    <Section id="autonomy">
      <SectionHeading eyebrow={autonomy.eyebrow} title={autonomy.title} description={autonomy.description} />

      <div className="track-3d mt-14">
        <ol className="track-3d-inner relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
          <span aria-hidden="true" className="absolute inset-x-4 bottom-[-18px] hidden h-2 rounded-full bg-gradient-to-r from-accent-line via-accent to-accent-2 lg:block" />
          {autonomy.levels.map((item, i) => (
            <Reveal as="li" key={item.level} delay={i * 110} className="min-w-0">
              <Card tilt className="flex h-full flex-col p-6 lg:mb-[var(--lift)]" style={{ '--lift': `${i * 22}px` }}>
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-accent">{t('common.level', 'Level {n}').replace('{n}', item.level)}</span>
                  <span aria-hidden="true" className="flex gap-1">
                    {autonomy.levels.map((_, j) => (
                      <span key={j} className={j <= i ? 'h-1.5 w-4 rounded-full bg-accent' : 'h-1.5 w-4 rounded-full bg-border-strong'} />
                    ))}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              </Card>
            </Reveal>
          ))}
        </ol>
      </div>

      <p className="mt-14 text-center">
        <SmartLink href="/features/autonomy-levels" className="group inline-flex items-center gap-1.5 font-semibold text-accent">
          {t('common.pickLevel', 'How to pick your level')}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </SmartLink>
      </p>
    </Section>
  )
}
