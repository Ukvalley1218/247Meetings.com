/**
 * Registry of feature pages (template T2, P011–P030). To add a page:
 * 1. create content/features/<slug>.js (copy autopilot.js as a starting point)
 * 2. import it below and add it to the array.
 * Its route, nav label and H1 come from content/nav.js (features list).
 */
import aiEmailDrafting from './ai-email-drafting'
import analytics from './analytics'
import approvals from './approvals'
import autoBooking from './auto-booking'
import autonomyLevels from './autonomy-levels'
import autopilot from './autopilot'
import calendarRouting from './calendar-routing'
import campaignBuilder from './campaign-builder'
import complianceSuppression from './compliance-suppression'
import deliverabilityGuardrails from './deliverability-guardrails'
import followUpSequences from './follow-up-sequences'
import humanHandoff from './human-handoff'
import icpPersonas from './icp-personas'
import incidentsAutoBrake from './incidents-auto-brake'
import leadImport from './lead-import'
import mailboxWarmup from './mailbox-warmup'
import mcpAiConnect from './mcp-ai-connect'
import replyHandling from './reply-handling'
import teamRoles from './team-roles'
import tracking from './tracking'

export const featurePages = [
  autopilot,
  aiEmailDrafting,
  followUpSequences,
  replyHandling,
  autoBooking,
  calendarRouting,
  autonomyLevels,
  deliverabilityGuardrails,
  mailboxWarmup,
  leadImport,
  icpPersonas,
  analytics,
  teamRoles,
  incidentsAutoBrake,
  humanHandoff,
  complianceSuppression,
  mcpAiConnect,
  approvals,
  tracking,
  campaignBuilder,
]

export const featurePageBySlug = Object.fromEntries(featurePages.map((page) => [page.slug, page]))
