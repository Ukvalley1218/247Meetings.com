import { ArrowRight } from 'lucide-react'
import Section from '@/components/layout/Section'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import Badge from '@/components/ui/Badge'
import IconTile from '@/components/ui/IconTile'
import SmartLink from '@/components/ui/SmartLink'
import { features } from '@/content/nav'
import { useNavText } from '@/content/i18n/nav'
import { spotlightHandlers } from '@/lib/spotlight'

/** Hub of all 20 feature pages, grouped by job (Send · Reply · Book · Protect · Control). */
export default function FeatureMap({ eyebrow, title, description, groups }) {
  const tr = useNavText()
  const groupNames = Object.keys(groups)

  return (
    <Section id="features" tone="muted">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groupNames.map((name, i) => {
          const group = groups[name]
          const links = features.filter((f) => f.group === name)
          return (
            <Reveal as="li" key={name} delay={(i % 3) * 90}>
              <div
                className="spotlight flex h-full flex-col rounded-card border border-border bg-bg p-6 transition-colors hover:border-accent-line"
                {...spotlightHandlers}
              >
                <div className="flex items-center gap-3">
                  <IconTile icon={group.icon} />
                  <h3 className="text-xl font-bold">{group.label ?? name}</h3>
                </div>
                <p className="mt-3 leading-relaxed text-muted">{group.text}</p>
                <ul className="mt-5 space-y-1 border-t border-border pt-4">
                  {links.map((link) => (
                    <li key={link.href}>
                      <SmartLink
                        href={link.href}
                        className="group -mx-2 flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors hover:bg-surface-2 hover:text-accent"
                      >
                        <span className="flex items-center gap-2">
                          {tr(link.label)}
                          {link.badge && <Badge tone="warn">{tr(link.badge)}</Badge>}
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 text-faint transition-[color,translate] group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
