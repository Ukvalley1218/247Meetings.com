import { CalendarCheck } from 'lucide-react'
import MockWindow from './MockWindow'

const slots = ['Tue 10:00', 'Wed 14:30', 'Thu 11:00']

function Message({ from, children, accent }) {
  return (
    <div className={accent ? 'rounded-lg border border-accent-line bg-accent-soft/60 p-3' : 'rounded-lg border border-border bg-bg p-3'}>
      <p className="text-[11px] font-semibold text-muted">{from}</p>
      <div className="mt-1 text-[13px] leading-relaxed">{children}</div>
    </div>
  )
}

export default function SlotsThreadMock() {
  return (
    <MockWindow title="Re: Month-end close at a 200-person fintech" label="Example email thread: the lead asks to talk, Nova replies with three time slots, the lead picks one and the meeting is booked">
      <div className="space-y-2.5">
        <Message from="Dana R. · 10:36">Looks relevant. Could we talk next week?</Message>
        <Message from="Nova, for Sam · 10:39" accent>
          <p>Happy to, Dana. These times work for Sam (your time zone):</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {slots.map((slot) => (
              <span key={slot} className="rounded-full border border-accent-line bg-surface px-2.5 py-0.5 text-xs font-semibold text-accent">
                {slot}
              </span>
            ))}
          </div>
          <p className="mt-2">Pick one and I will send the invite.</p>
        </Message>
        <Message from="Dana R. · 11:02">Tuesday at 10 works.</Message>
      </div>
      <p className="mt-3 flex items-center gap-2 rounded-lg bg-ok-soft px-3 py-2 text-xs font-semibold text-ok-text">
        <CalendarCheck className="size-4" /> Booked Tue 10:00 with Sam · Google Meet link sent
      </p>
    </MockWindow>
  )
}
