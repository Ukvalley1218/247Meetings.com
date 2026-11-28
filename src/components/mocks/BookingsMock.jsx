import { Video } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const bookings = [
  { day: 'Tue', date: '12', time: '10:00–10:30', lead: 'Dana R. · VP Finance', rep: 'Sam (AE)', reminder: '24h sent' },
  { day: 'Wed', date: '13', time: '14:30–15:00', lead: 'Oliver B. · COO', rep: 'Riya (AE)', reminder: 'Scheduled' },
  { day: 'Thu', date: '14', time: '11:00–11:30', lead: 'Hana K. · Head of Ops', rep: 'Sam (AE)', reminder: 'Scheduled' },
]

export default function BookingsMock() {
  return (
    <MockWindow title="Bookings · this week" label="Example list of booked meetings with Google Meet links, reps and reminder status">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold">Upcoming meetings</p>
        <Badge tone="accent">Routing: round robin</Badge>
      </div>
      <ul className="space-y-3">
        {bookings.map((booking) => (
          <li key={booking.lead} className="flex gap-3 rounded-lg border border-border bg-bg p-3">
            <div className="grid w-12 shrink-0 place-items-center rounded-lg bg-accent-soft py-1.5 text-accent">
              <span className="text-[10px] font-semibold uppercase">{booking.day}</span>
              <span className="text-lg font-bold leading-none">{booking.date}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{booking.lead}</p>
              <p className="mt-0.5 text-xs text-muted">
                {booking.time} · with {booking.rep}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-accent">
                  <Video className="size-3.5" /> Meet link
                </span>
                <Badge tone={booking.reminder === '24h sent' ? 'ok' : 'neutral'}>Reminder: {booking.reminder}</Badge>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </MockWindow>
  )
}
