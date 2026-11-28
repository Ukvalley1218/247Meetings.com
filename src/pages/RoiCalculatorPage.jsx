import { useMemo, useState } from 'react'
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChevronDown, FileDown, Info, RotateCcw } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import PageHero from '@/components/marketing/PageHero'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import NumberField from '@/components/tools/NumberField'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { Honeypot } from '@/components/ui/Field'
import { useThemeColors } from '@/hooks/useThemeColors'
import PageMeta from '@/components/layout/PageMeta'
import { trackEvent } from '@/lib/analytics'
import { HONEYPOT_FIELD, collectErrors, formToObject, submitForm } from '@/lib/forms'
import { calculateRoi, defaultAssumptions, defaultInputs, formatNumber } from '@/lib/roi'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

const faqs = [
  { question: 'Is this a forecast of my results?', answer: 'No. It is an illustrative model based on the numbers you enter. Real results depend on your offer, list and market.' },
  { question: 'Where do the default numbers come from?', answer: 'They are example values to get you started, not benchmarks. Replace them with your own.' },
  { question: 'Why is hours saved calculated this way?', answer: 'It multiplies the follow-ups, replies and meetings in the model by the minutes each usually takes by hand. Change the minutes under Assumptions to match your team.' },
]

function Result({ label, value, sub, accent }) {
  return (
    <div className="rounded-card border border-border bg-bg p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className={accent ? 'mt-1 text-3xl font-semibold tabular-nums text-accent' : 'mt-1 text-3xl font-semibold tabular-nums'}>{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </div>
  )
}

/** Email gate for the PDF export only (WEBSITE_SPEC.md §9.1). Uses the browser’s print-to-PDF. */
function PdfGate() {
  const [state, setState] = useState('idle') // idle | open | submitting | ready | error
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const errors = collectErrors(form)
    if (errors.email) return setError(errors.email)
    setError('')
    setState('submitting')
    trackEvent('tool_use', { tool: 'roi-calculator', action: 'pdf' })
    const result = await submitForm('roi-pdf', formToObject(form))
    setState(result.ok ? 'ready' : 'error')
  }

  if (state === 'ready') {
    return (
      <div className="no-print rounded-card border border-ok bg-ok-soft p-5">
        <p className="font-semibold text-ok-text">Thanks. Your report is ready.</p>
        <p className="mt-1 text-sm">In the print dialog, choose “Save as PDF”.</p>
        <Button className="mt-4" icon={FileDown} onClick={() => window.print()}>
          Save as PDF
        </Button>
      </div>
    )
  }

  if (state === 'idle') {
    return (
      <Button variant="secondary" icon={FileDown} onClick={() => setState('open')} className="no-print w-full sm:w-auto">
        Get these results as a PDF
      </Button>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="no-print relative rounded-card border border-border bg-bg p-5">
      <label htmlFor="roi-email" className="block text-sm font-medium">
        Work email
      </label>
      <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
        <input
          id="roi-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'roi-email-error' : undefined}
          className="h-11 flex-1 rounded-input border border-border-strong bg-surface px-3.5 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20"
        />
        <Button type="submit" disabled={state === 'submitting'}>
          {state === 'submitting' ? 'Sending…' : 'Get the PDF'}
        </Button>
      </div>
      <Honeypot name={HONEYPOT_FIELD} />
      {(error || state === 'error') && (
        <p id="roi-email-error" role="alert" className="mt-2 text-sm font-medium text-danger-text">
          {error || 'Something went wrong. Please try again.'}
        </p>
      )}
      <p className="mt-2 text-xs text-muted">We will also send you occasional outbound tips. Unsubscribe any time.</p>
    </form>
  )
}

/** P080 · Outbound ROI calculator (template T11). All math client-side; illustrative only. */
export default function RoiCalculatorPage() {
  const pageMeta = {
    title: 'Outbound ROI calculator: cost per meeting | 247Meetings',
    description: 'Estimate meetings per month, cost per meeting and hours saved with your own numbers. Illustrative model, all assumptions editable.',
  }
  const [inputs, setInputs] = useState(defaultInputs)
  const [assumptions, setAssumptions] = useState(defaultAssumptions)
  const result = useMemo(() => calculateRoi(inputs, assumptions), [inputs, assumptions])
  const colors = useThemeColors(['accent', 'faint', 'border', 'muted', 'surface', 'text'])

  const setInput = (key) => (value) => setInputs((prev) => ({ ...prev, [key]: value }))
  const setAssumption = (key) => (value) => setAssumptions((prev) => ({ ...prev, [key]: value }))

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: 'Home', href: '/' },
            { label: 'ROI calculator', href: '/tools/roi-calculator' },
          ]),
          faqJsonLd(faqs),
        ]}
      />

      <PageHero
        breadcrumbs={[{ label: 'Tools' }, { label: 'ROI calculator' }]}
        title="Outbound ROI calculator"
        description="Estimate meetings per month, cost per meeting and hours saved with your own numbers. Every assumption is visible and editable."
      />

      <Section className="!pt-10 lg:!pt-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-10">
          <Card className="no-print p-6 sm:p-7 lg:self-start">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Your numbers</h2>
              <button
                type="button"
                onClick={() => {
                  setInputs(defaultInputs)
                  setAssumptions(defaultAssumptions)
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent"
              >
                <RotateCcw aria-hidden="true" className="size-4" /> Reset
              </button>
            </div>
            <p className="mt-1 text-sm text-muted">Example values to start. Change them to yours; amounts work in any currency.</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <NumberField label="SDR fully-loaded cost" unit="/ month" value={inputs.sdrCost} onChange={setInput('sdrCost')} step={100} hint="Salary, benefits, tools and management" />
              <NumberField label="Current meetings" unit="/ month" value={inputs.currentMeetings} onChange={setInput('currentMeetings')} />
              <NumberField label="Emails per day" unit="/ day" value={inputs.emailsPerDay} onChange={setInput('emailsPerDay')} hint="Across all mailboxes" />
              <NumberField label="Reply rate" unit="%" value={inputs.replyRate} onChange={setInput('replyRate')} max={100} step={0.5} />
              <NumberField label="Positive replies" unit="% of replies" value={inputs.positiveRate} onChange={setInput('positiveRate')} max={100} />
              <NumberField label="Positive reply to meeting" unit="%" value={inputs.replyToMeeting} onChange={setInput('replyToMeeting')} max={100} />
              <NumberField label="247Meetings plan cost" unit="/ month" value={inputs.planCost} onChange={setInput('planCost')} hint="See the pricing page" />
            </div>

            <details className="group mt-6 rounded-card border border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                Assumptions
                <ChevronDown aria-hidden="true" className="size-5 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <div className="grid gap-5 border-t border-border p-4 sm:grid-cols-2">
                <NumberField label="Working days" unit="/ month" value={assumptions.workingDays} onChange={setAssumption('workingDays')} max={31} />
                <NumberField label="Follow-ups share of sends" unit="%" value={assumptions.followUpShare} onChange={setAssumption('followUpShare')} max={100} />
                <NumberField label="Minutes per follow-up by hand" unit="min" value={assumptions.minutesPerFollowUp} onChange={setAssumption('minutesPerFollowUp')} />
                <NumberField label="Minutes per reply by hand" unit="min" value={assumptions.minutesPerReply} onChange={setAssumption('minutesPerReply')} />
                <NumberField label="Minutes to schedule a meeting" unit="min" value={assumptions.minutesPerMeeting} onChange={setAssumption('minutesPerMeeting')} />
              </div>
            </details>
          </Card>

          <div className="print-area space-y-6">
            <Card className="p-6 sm:p-7">
              <h2 className="text-lg font-bold">Estimated results</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2" aria-live="polite">
                <Result label="Meetings per month" value={formatNumber(result.meetings, 1)} sub={`From ${formatNumber(result.emailsPerMonth)} emails and ${formatNumber(result.replies)} replies`} accent />
                <Result label="Hours saved per month" value={formatNumber(result.hoursSaved)} sub="Follow-ups, replies and scheduling" />
                <Result label="Cost per meeting today" value={formatNumber(result.costPerMeetingNow)} sub="SDR cost ÷ current meetings" />
                <Result label="Cost per meeting with 247Meetings" value={formatNumber(result.costPerMeetingNova)} sub="Plan cost ÷ estimated meetings" accent />
              </div>
            </Card>

            <Card className="p-6 sm:p-7">
              <h2 className="text-lg font-bold">Cumulative cost over 12 months</h2>
              <p className="mt-1 text-sm text-muted">
                Difference after a year: <span className="font-semibold text-fg">{formatNumber(result.yearlyDifference)}</span>
              </p>
              <div className="mt-5 h-64" role="img" aria-label={`Chart: after 12 months an SDR costs ${formatNumber(result.months[11].sdr)} and 247Meetings costs ${formatNumber(result.months[11].nova)}.`}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={result.months} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="roi-nova" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={colors.accent} stopOpacity={0.35} />
                        <stop offset="100%" stopColor={colors.accent} stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={colors.border} vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: colors.muted, fontSize: 12 }} axisLine={{ stroke: colors.border }} tickLine={false} />
                    <YAxis tick={{ fill: colors.muted, fontSize: 12 }} axisLine={false} tickLine={false} width={56} tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : v)} />
                    <Tooltip
                      formatter={(value) => formatNumber(value)}
                      contentStyle={{ background: colors.surface, border: `1px solid ${colors.border}`, borderRadius: 10, color: colors.text }}
                    />
                    <Legend wrapperStyle={{ fontSize: 13, color: colors.muted }} />
                    <Area type="monotone" dataKey="sdr" name="Hiring an SDR" stroke={colors.faint} fill="transparent" strokeWidth={2} strokeDasharray="5 4" />
                    <Area type="monotone" dataKey="nova" name="247Meetings" stroke={colors.accent} fill="url(#roi-nova)" strokeWidth={2.5} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <p className="flex items-start gap-2 text-sm font-medium text-warn-text">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              Illustrative estimate based on the numbers you entered. Not a forecast or a guarantee of results.
            </p>

            <PdfGate />
          </div>
        </div>
      </Section>

      <Section tone="muted" className="no-print">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.045em]">How the calculator works</h2>
          <ol className="mt-6 list-decimal space-y-3 pl-5 leading-relaxed text-muted marker:text-accent">
            <li>
              <strong className="text-fg">Emails per month</strong> = emails per day × working days.
            </li>
            <li>
              <strong className="text-fg">Meetings</strong> = emails × reply rate × positive-reply share × positive-reply-to-meeting rate.
            </li>
            <li>
              <strong className="text-fg">Hours saved</strong> = (follow-ups × minutes each + replies × minutes each + meetings × minutes to schedule) ÷ 60.
            </li>
            <li>
              <strong className="text-fg">Cost per meeting</strong> = monthly cost ÷ meetings, today and with 247Meetings.
            </li>
          </ol>
          <p className="mt-6 leading-relaxed text-muted">
            The model assumes the same reply and meeting rates with 247Meetings as you enter for today. Many teams find that consistent follow-up and fast replies help, but the calculator does not assume any uplift.
          </p>
        </div>
      </Section>

      <div className="no-print">
        <FaqSection items={faqs} title="Calculator questions" tone="default" />
        <RelatedLinks
          eyebrow="Keep exploring"
          title="Related pages"
          tone="muted"
          items={[
            { label: '247Meetings vs hiring an SDR', title: 'An honest comparison', href: '/compare/hiring-an-sdr' },
            { label: 'Pricing', title: 'Plans that scale with meetings, not seats', href: '/pricing' },
            { label: 'Analytics', title: 'See meetings booked per campaign', href: '/features/analytics' },
          ]}
        />
        <CtaBand />
      </div>
    </>
  )
}
