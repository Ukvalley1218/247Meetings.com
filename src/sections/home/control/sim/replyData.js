import {
  ArrowRightLeft,
  Ban,
  CalendarCheck,
  Clock,
  MailX,
  MessageSquare,
  Phone,
  Plane,
  Scale,
} from 'lucide-react'

/** Icon per reply type, keyed by the English type name (the type's id). */
const ICONS = {
  Interested: CalendarCheck,
  Objection: MessageSquare,
  'Not now': Clock,
  'Out of office': Plane,
  'Opt-out': Ban,
  'Legal threat': Scale,
  'Call me': Phone,
  Forwarded: ArrowRightLeft,
  Bounce: MailX,
}

/**
 * The nine reply types (same order as content/features/reply-handling.js). `id` is the English name;
 * the shown name, example, action and short label come from the home text (replies.types), by index.
 */
export const REPLY_TYPES = [
  { id: 'Interested', tone: 'ok' },
  { id: 'Objection', tone: 'warn' },
  { id: 'Not now', tone: 'warn' },
  { id: 'Out of office', tone: 'neutral' },
  { id: 'Opt-out', tone: 'danger' },
  { id: 'Legal threat', tone: 'danger' },
  { id: 'Call me', tone: 'accent' },
  { id: 'Forwarded', tone: 'accent' },
  { id: 'Bounce', tone: 'neutral' },
].map((t) => ({ ...t, icon: ICONS[t.id] ?? MessageSquare }))

/**
 * Example incoming replies (made up), each tagged with the type id Nova sorts it into.
 * The sender and text come from the home text (replies.stream), by index.
 */
export const REPLY_STREAM = [
  'Interested',
  'Out of office',
  'Objection',
  'Not now',
  'Opt-out',
  'Bounce',
  'Call me',
  'Forwarded',
  'Interested',
  'Legal threat',
  'Out of office',
  'Interested',
].map((type) => ({ type }))

/** Counts after one pass of REPLY_STREAM: the static, pre-rendered and reduced-motion state. */
export function staticCounts() {
  const counts = Object.fromEntries(REPLY_TYPES.map((t) => [t.id, 0]))
  REPLY_STREAM.forEach((r) => {
    counts[r.type] += 1
  })
  return counts
}
