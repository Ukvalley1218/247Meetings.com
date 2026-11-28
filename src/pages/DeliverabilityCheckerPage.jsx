import { useState } from 'react'
import { ArrowRight, CircleAlert, CircleCheck, CircleX, Info, Search, ShieldCheck } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Container from '@/components/layout/Container'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import PageMeta from '@/components/layout/PageMeta'
import { trackEvent } from '@/lib/analytics'
import { checkDomain, checkInfo, demoResult, isLive, normalizeDomain } from '@/lib/dnsCheck'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'
import { cn } from '@/lib/cn'

const statusMeta = {
  pass: { label: 'Pass', tone: 'ok', icon: CircleCheck, ring: 'border-ok', iconClass: 'text-ok-text' },
  warn: { label: 'Needs attention', tone: 'warn', icon: CircleAlert, ring: 'border-warn', iconClass: 'text-warn-text' },
  fail: { label: 'Missing or broken', tone: 'danger', icon: CircleX, ring: 'border-danger', iconClass: 'text-danger-text' },
}

const faqs = [
  { question: 'What does this checker look at?', answer: 'Your domain’s SPF, DKIM (common selectors such as google), DMARC and MX records.' },
  { question: 'Do you store the domain I check?', answer: 'The domain is only used to run the check.' },
  { question: 'My DKIM check failed but I use DKIM. Why?', answer: 'The checker tries common selectors. If your provider uses a different selector, DKIM may still be set up correctly.' },
]

function CheckCard({ check }) {
  const meta = statusMeta[check.status] ?? statusMeta.fail
  const info = checkInfo[check.id] ?? { title: check.id.toUpperCase() }
  const Icon = meta.icon
  const fix = check.fix ?? (check.status !== 'pass' ? info.fix : null)
  return (
    <li className={cn('animate-panel rounded-card border-l-4 bg-surface p-5 shadow-card sm:p-6', meta.ring)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <Icon aria-hidden="true" className={cn('size-5', meta.iconClass)} />
          {info.title}
        </h3>
        <Badge tone={meta.tone}>{meta.label}</Badge>
      </div>
      <p className="mt-2 text-sm text-muted">{info.what}</p>
      <p className="mt-3 font-medium">{check.summary}</p>
      {check.record && <code className="mt-3 block overflow-x-auto whitespace-nowrap rounded-lg bg-surface-2 px-3 py-2 font-mono text-xs">{check.record}</code>}
      {fix && (
        <p className="mt-3 text-sm">
          <span className="font-semibold">How to fix: </span>
          {fix}
        </p>
      )}
    </li>
  )
}

/** P081 · Free SPF/DKIM/DMARC checker (template T11). Frontend only; backend contract in lib/dnsCheck.js. */
export default function DeliverabilityCheckerPage() {
  const pageMeta = {
    title: 'Free SPF, DKIM and DMARC checker | 247Meetings',
    description: 'Check any domain’s SPF, DKIM, DMARC and MX records and get plain-English fixes. Free, no sign-up.',
  }
  const [value, setValue] = useState('')
  const [status, setStatus] = useState('idle') // idle | checking | done | error
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    trackEvent('tool_use', { tool: 'deliverability-checker' })
    if (!isLive) {
      setError('')
      setResult(demoResult)
      setStatus('done')
      return
    }
    const domain = normalizeDomain(value)
    if (!domain) {
      setError('Enter a domain like yourcompany.com')
      return
    }
    setError('')
    setStatus('checking')
    try {
      setResult(await checkDomain(domain))
      setStatus('done')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  const passed = result?.checks.filter((c) => c.status === 'pass').length ?? 0

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: 'Home', href: '/' },
            { label: 'Deliverability checker', href: '/tools/deliverability-checker' },
          ]),
          faqJsonLd(faqs),
        ]}
      />

      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0" />
          <div className="blob float-a -top-40 left-1/2 size-[26rem] -translate-x-1/2 bg-accent" />
        </div>
        <Container className="relative pb-14 pt-8 lg:pb-20 lg:pt-12">
          <Breadcrumbs items={[{ label: 'Tools' }, { label: 'Deliverability checker' }]} />
          <div className="enter mx-auto mt-10 max-w-2xl text-center">
            <Badge tone="accent">
              <ShieldCheck aria-hidden="true" className="size-3.5" /> Free tool
            </Badge>
            <h1 className="mt-5 text-balance text-[2.25rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem] lg:text-[3.25rem]">
              Free SPF, DKIM and DMARC checker
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">Enter your domain to see whether your email authentication is set up, with plain-English fixes.</p>

            <form noValidate onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <label htmlFor="domain" className="sr-only">
                Your domain
              </label>
              <div className="relative flex-1">
                <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-faint" />
                <input
                  id="domain"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  spellCheck={false}
                  placeholder="yourcompany.com"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? 'domain-error' : undefined}
                  className="h-12 w-full rounded-full border border-border-strong bg-surface pl-12 pr-4 text-[15px] shadow-card focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20"
                />
              </div>
              <Button type="submit" size="lg" disabled={status === 'checking'}>
                {status === 'checking' ? 'Checking…' : 'Check domain'}
              </Button>
            </form>
            {error && (
              <p id="domain-error" role="alert" className="mt-3 text-sm font-medium text-danger-text">
                {error}
              </p>
            )}
            {!isLive && (
              <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2 text-sm text-warn-text">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                Demo mode: live checks are not connected yet, so this shows a sample result for example.com.
              </p>
            )}
          </div>
        </Container>
      </section>

      {result && (
        <Section>
          <div className="mx-auto max-w-3xl" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold tracking-[-0.045em]">
                Results for <span className="text-accent">{result.domain}</span>
              </h2>
              <div className="flex items-center gap-2">
                {result.demo && <Badge tone="warn">Sample result</Badge>}
                <Badge tone={passed === result.checks.length ? 'ok' : 'warn'}>
                  {passed} of {result.checks.length} passed
                </Badge>
              </div>
            </div>
            <ul className="mt-6 space-y-4">
              {result.checks.map((check) => (
                <CheckCard key={check.id} check={check} />
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4 rounded-card border border-accent-line bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-bold">Let 247Meetings watch this for you</p>
                <p className="mt-1 text-sm text-muted">Nova checks SPF, DKIM, DMARC, your tracking domain and blacklists on every sending domain, and stops sending if something goes wrong.</p>
              </div>
              <Button href="/features/deliverability-guardrails" icon={ArrowRight} className="shrink-0">
                See guardrails
              </Button>
            </div>
          </div>
        </Section>
      )}

      <Section tone="muted">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.045em]">What the checker looks at</h2>
          <dl className="mt-6 space-y-5">
            {Object.entries(checkInfo).map(([id, info]) => (
              <div key={id} className="rounded-card border border-border bg-bg p-5">
                <dt className="font-bold">{info.title}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{info.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <FaqSection items={faqs} title="Checker questions" tone="default" />
      <RelatedLinks
        eyebrow="Learn more"
        title="Related reading"
        tone="muted"
        items={[
          { label: 'SPF, DKIM and DMARC explained', title: 'The full guide to the three records', href: '/guides/spf-dkim-dmarc' },
          { label: 'Email deliverability guide', title: 'Get sales email into the inbox', href: '/guides/email-deliverability' },
          { label: 'Gmail and Yahoo sender rules', title: 'What the requirements ask for', href: '/blog/gmail-yahoo-bulk-sender-rules' },
        ]}
      />
      <CtaBand />
    </>
  )
}
