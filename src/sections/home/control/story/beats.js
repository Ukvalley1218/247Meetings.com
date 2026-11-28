/**
 * "One lead, one day": the six beats of the scroll story. Example data only (Dana R. is not a real lead).
 * Times, days and tones live here; every word is in the home text (content/i18n/home/en.js → story),
 * merged in by useStoryText().
 */

export const lead = { name: 'Dana R.' }

/** The three proposed slots. Days are English keys, shown in the current language via the home text's `days`. */
export const slots = ['Tue 10:00', 'Wed 14:30', 'Thu 11:00']

/** Minutes from Monday 00:00 of the first week. Booked lands on Tuesday of the following week. */
const MON = 0
const WED = 2 * 1440
const NEXT_TUE = 8 * 1440

/** In the order of `story.beats` in the home text. */
export const beats = [
  { id: 'compose', day: 'Mon', time: '09:42', minutes: MON + 9 * 60 + 42, tone: 'email' },
  { id: 'sent', day: 'Mon', time: '09:42', minutes: MON + 9 * 60 + 42, tone: 'email' },
  { id: 'reply', day: 'Wed', time: '14:05', minutes: WED + 14 * 60 + 5, tone: 'reply' },
  { id: 'classified', day: 'Wed', time: '14:05', minutes: WED + 14 * 60 + 5, tone: 'reply' },
  { id: 'slots', day: 'Wed', time: '14:05', minutes: WED + 14 * 60 + 5, tone: 'reply' },
  { id: 'booked', day: 'Tue', time: '10:00', minutes: NEXT_TUE + 10 * 60, tone: 'meet' },
]

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const pad = (n) => String(n).padStart(2, '0')

/** Minutes since Monday 00:00 -> { day: 'Wed', time: '14:05' } (English day key). */
export function formatClock(minutes) {
  const m = Math.max(0, Math.round(minutes))
  const ofDay = m % 1440
  return { day: DAYS[Math.floor(m / 1440) % 7], time: `${pad(Math.floor(ofDay / 60))}:${pad(ofDay % 60)}` }
}

export const toneVar = {
  email: 'var(--stage-email)',
  reply: 'var(--stage-reply)',
  meet: 'var(--stage-meet)',
}
