/**
 * Use-case pages (template T6, P057–P062). To add one, create
 * content/use-cases/<slug>.js (copy outbound-meeting-booking.js) and add it below.
 * KPIs must stay labelled "illustrative" (WEBSITE_SPEC.md §6).
 */
import eventFollowUp from './event-follow-up'
import leadReactivation from './lead-reactivation'
import noShowRecovery from './no-show-recovery'
import outboundMeetingBooking from './outbound-meeting-booking'
import partnershipOutreach from './partnership-outreach'
import webinarFollowUp from './webinar-follow-up'

export const useCasePages = [
  outboundMeetingBooking,
  leadReactivation,
  eventFollowUp,
  noShowRecovery,
  webinarFollowUp,
  partnershipOutreach,
]

export const useCasePageBySlug = Object.fromEntries(useCasePages.map((page) => [page.slug, page]))
