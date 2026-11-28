import { ArrowRight } from 'lucide-react'
import Card from '@/components/ui/Card'
import IconTile from '@/components/ui/IconTile'
import SmartLink from '@/components/ui/SmartLink'
import { spotlightHandlers } from '@/lib/spotlight'

/**
 * Icon, title, text and an optional "Learn more" link. The whole card is clickable.
 * `learnMore` / `learnMoreAbout` ("about {title}") override the link text for translations.
 */
export default function FeatureCard({ icon, title, text, href, learnMore = 'Learn more', learnMoreAbout }) {
  return (
    <Card
      className="spotlight group relative flex h-full flex-col p-6 transition-[border-color,translate,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent-line hover:shadow-pop"
      {...spotlightHandlers}
    >
      <IconTile
        icon={icon}
        className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
      />
      <h3 className="mt-5 text-lg font-bold">{title}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-muted">{text}</p>
      {href && (
        <SmartLink
          href={href}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent after:absolute after:inset-0 after:rounded-card"
        >
          {learnMore}
          <span className="sr-only"> {learnMoreAbout ? learnMoreAbout.replace('{title}', title) : <>about {title}</>}</span>
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </SmartLink>
      )}
    </Card>
  )
}
