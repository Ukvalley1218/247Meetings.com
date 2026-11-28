import { CircleCheck } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import PageMeta from '@/components/layout/PageMeta'

import * as thankYouContent from '@/content/pages/thank-you'
import { useContent } from '@/content/i18n/registry'

/** Utility page (not counted in the 100). Fire the conversion event here once analytics is wired. */
export default function ThankYouPage() {
  const { state } = useLocation()
  const { thankYouPage: page } = useContent('pages/thank-you', thankYouContent)
  const message = page.messages[state?.form] ?? page.messages.default
  const pageMeta = { title: `${message.title} | 247Meetings`, description: message.text }

  return (
    <Container className="py-20 lg:py-32">
      <PageMeta {...pageMeta} />
      <div className="mx-auto max-w-xl text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-ok-soft text-ok-text">
          <CircleCheck aria-hidden="true" className="size-7" />
        </span>
        <h1 className="mt-6 text-[2.25rem] font-semibold tracking-[-0.045em]">{message.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{message.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">{page.home}</Button>
          <Button href="/#product" variant="secondary">
            {page.explore}
          </Button>
        </div>
      </div>
    </Container>
  )
}
