import { CalendarCheck, Mail, MessageSquare, Repeat, UserRound } from 'lucide-react'

/**
 * Example emails for the autonomy simulator. Subjects (made up) are in the home text
 * (autonomyDial.subjects), in this order.
 */
export const EMAIL_STREAM = [
  { kind: 'first', template: true },
  { kind: 'followup', template: true },
  { kind: 'reply', template: true },
  { kind: 'first', template: false },
  { kind: 'booking', template: true },
  { kind: 'handoff', template: true },
  { kind: 'followup', template: false },
  { kind: 'reply', template: true },
]

/** Icon and colour per kind; the labels are in the home text (autonomyDial.kinds). */
export const KINDS = {
  first: { icon: Mail, color: 'var(--stage-email)' },
  followup: { icon: Repeat, color: 'var(--stage-email)' },
  reply: { icon: MessageSquare, color: 'var(--stage-reply)' },
  booking: { icon: CalendarCheck, color: 'var(--stage-meet)' },
  handoff: { icon: UserRound, color: 'var(--danger)' },
}

/**
 * Where an email goes at a given level: 'approval', 'handoff' or 'sent'.
 * L1 all stop · L2 first emails stop · L3 non-template emails stop · L4 none stop.
 * Handoffs go to a person at every level.
 */
export function routeFor(level, card) {
  if (card.kind === 'handoff') return 'handoff'
  if (level === 1) return 'approval'
  if (level === 2) return card.kind === 'first' ? 'approval' : 'sent'
  if (level === 3) return card.template ? 'sent' : 'approval'
  return 'sent'
}

/** The outcome of one pass through EMAIL_STREAM: used for SSR, reduced motion and level changes. */
export function staticBatch(level) {
  const waiting = []
  const handoffs = []
  let sent = 0
  EMAIL_STREAM.forEach((card, i) => {
    const route = routeFor(level, card)
    const item = { uid: `s${i}`, idx: i }
    if (route === 'approval') waiting.push(item)
    else if (route === 'handoff') handoffs.push(item)
    else sent += 1
  })
  return { waiting, handoffs, sent }
}
