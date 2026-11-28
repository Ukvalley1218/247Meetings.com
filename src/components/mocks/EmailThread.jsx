import { CalendarCheck } from 'lucide-react'
import MockWindow from './MockWindow'
import { useI18n } from '@/hooks/useI18n'

function Message({ meta, accent, children }) {
  return (
    <div className={accent ? 'rounded-lg border border-accent-line bg-accent-soft/60 p-4' : 'rounded-lg border border-border bg-bg p-4'}>
      <p className="text-[11px] font-semibold text-muted">{meta}</p>
      <div className="mt-2 space-y-2 text-[13px] leading-relaxed">{children}</div>
    </div>
  )
}

/**
 * Content-driven sample thread: first email → interested reply → Nova's slot offer → outcome.
 * `thread`: { subject, email: { from, to, body: [] }, reply: { from, body }, nova: { from, body: [], slots: [], close }, outcome }
 */
export default function EmailThread({ thread }) {
  const { t } = useI18n()
  const { subject, email, reply, nova, outcome } = thread
  return (
    <MockWindow title={subject} label={t('thread.ariaLabel', 'Example email thread: {subject}. The lead replies with interest and Nova offers meeting times.').replace('{subject}', subject)}>
      <div className="space-y-3">
        <Message meta={`${email.from} → ${email.to} · ${t('thread.firstEmail', 'First email')}`}>
          {email.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Message>
        <Message meta={`${reply.from} · ${t('thread.reply', 'Reply')}`}>
          <p>{reply.body}</p>
        </Message>
        <Message meta={`${nova.from} · ${t('thread.sentByNova', 'Sent by Nova')}`} accent>
          {nova.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="flex flex-wrap gap-1.5">
            {nova.slots.map((slot) => (
              <span key={slot} className="rounded-full border border-accent-line bg-surface px-2.5 py-0.5 text-xs font-semibold text-accent">
                {slot}
              </span>
            ))}
          </div>
          <p>{nova.close}</p>
        </Message>
      </div>
      <p className="mt-3 flex items-start gap-2 rounded-lg bg-ok-soft px-3 py-2 text-xs font-semibold text-ok-text">
        <CalendarCheck className="mt-px size-4 shrink-0" /> {outcome}
      </p>
    </MockWindow>
  )
}
