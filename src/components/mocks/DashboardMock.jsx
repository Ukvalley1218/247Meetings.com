import { useInView } from '@/hooks/useInView'
import MockWindow from './MockWindow'

const tiles = [
  { label: 'Emails sent', value: '1,284' },
  { label: 'Replies', value: '96' },
  { label: 'Interested', value: '31' },
  { label: 'Meetings booked', value: '18' },
]

const weeks = [35, 48, 42, 60, 55, 72, 68, 85]

const feed = [
  { time: '10:42', text: 'Booked a meeting with Dana R. for Tue 10:00' },
  { time: '10:31', text: 'Classified a reply from Marcus T. as "not now", snoozed 30 days' },
  { time: '09:58', text: 'Sent follow-up 2 of 3 to 42 leads in "Fintech CFOs"' },
]

export default function DashboardMock() {
  const [chartRef, chartInView] = useInView()
  return (
    <MockWindow title="Dashboard" label="Example dashboard showing emails sent, replies, meetings booked and an activity feed">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-lg border border-border bg-bg p-3">
            <p className="text-xs text-muted">{tile.label}</p>
            <p className="mt-1 text-xl font-bold">{tile.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-5">
        <div className="rounded-lg border border-border bg-bg p-3 md:col-span-3">
          <p className="text-xs font-semibold text-muted">Meetings booked per week</p>
          <div ref={chartRef} className="mt-3 flex h-28 items-end gap-2">
            {weeks.map((height, i) => (
              <div
                key={i}
                className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-accent to-accent-2 transition-transform duration-700 ease-out"
                style={{
                  height: `${height}%`,
                  transform: `scaleY(${chartInView ? 1 : 0})`,
                  transitionDelay: `${i * 70}ms`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-bg p-3 md:col-span-2">
          <p className="text-xs font-semibold text-muted">Agent activity</p>
          <ul className="mt-2 space-y-2.5">
            {feed.map((item) => (
              <li key={item.time} className="flex gap-2 text-xs leading-snug">
                <span className="shrink-0 font-mono text-faint">{item.time}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MockWindow>
  )
}
