import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import SmartLink from '@/components/ui/SmartLink'
import PageMeta from '@/components/layout/PageMeta'

const links = [
  { label: 'Pricing', href: '/pricing' },
  { label: 'Book a demo', href: '/demo' },
  { label: 'Contact', href: '/contact' },
]

export default function NotFoundPage() {
  const pageMeta = { title: 'Page not found | 247Meetings', description: 'The page you were looking for does not exist.' }

  return (
    <Container className="py-20 lg:py-32">
      <PageMeta {...pageMeta} />
      <div className="mx-auto max-w-xl text-center">
        <p className="text-sm font-semibold text-accent">404</p>
        <h1 className="mt-3 text-[2.25rem] font-semibold tracking-[-0.045em]">Page not found</h1>
        <p className="mt-4 text-lg text-muted">The page may have moved, or the link may be wrong.</p>
        <Button href="/" className="mt-8">
          Back to home
        </Button>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <SmartLink href={link.href} className="font-medium text-accent hover:underline">
                {link.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  )
}
