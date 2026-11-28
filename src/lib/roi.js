/**
 * ROI calculator math (WEBSITE_SPEC.md §9.1). Pure and client-side.
 * All inputs are plain numbers; percentages are 0–100.
 */
export const defaultInputs = {
  sdrCost: 7000,
  emailsPerDay: 50,
  replyRate: 4,
  positiveRate: 30,
  replyToMeeting: 60,
  currentMeetings: 8,
  planCost: 249,
}

export const defaultAssumptions = {
  workingDays: 21,
  followUpShare: 60,
  minutesPerFollowUp: 3,
  minutesPerReply: 4,
  minutesPerMeeting: 15,
}

const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : 0)

export function calculateRoi(inputs, assumptions) {
  const i = Object.fromEntries(Object.entries(inputs).map(([k, v]) => [k, num(v)]))
  const a = Object.fromEntries(Object.entries(assumptions).map(([k, v]) => [k, num(v)]))

  const emailsPerMonth = i.emailsPerDay * a.workingDays
  const replies = emailsPerMonth * (i.replyRate / 100)
  const positiveReplies = replies * (i.positiveRate / 100)
  const meetings = positiveReplies * (i.replyToMeeting / 100)

  const followUps = emailsPerMonth * (a.followUpShare / 100)
  const minutesSaved = followUps * a.minutesPerFollowUp + replies * a.minutesPerReply + meetings * a.minutesPerMeeting
  const hoursSaved = minutesSaved / 60

  const costPerMeetingNow = i.currentMeetings > 0 ? i.sdrCost / i.currentMeetings : null
  const costPerMeetingNova = meetings > 0 ? i.planCost / meetings : null

  const months = Array.from({ length: 12 }, (_, index) => {
    const m = index + 1
    return { month: `M${m}`, sdr: Math.round(i.sdrCost * m), nova: Math.round(i.planCost * m) }
  })

  return {
    emailsPerMonth,
    replies,
    positiveReplies,
    meetings,
    hoursSaved,
    costPerMeetingNow,
    costPerMeetingNova,
    yearlyDifference: (i.sdrCost - i.planCost) * 12,
    months,
  }
}

export const formatNumber = (n, digits = 0) =>
  n == null ? '—' : n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: 0 })
