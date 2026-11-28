import { plans } from '@/content/pricing'

export const MAX_MAILBOXES = 16 // the slider's top stop means "16 or more"

/** The plan that fits a mailbox count: the first one whose limit covers it. */
export function planForMailboxes(count) {
  return plans.find((plan) => count <= plan.mailboxes) ?? plans[plans.length - 1]
}
