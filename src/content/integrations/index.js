import { Building2, Calendar, Cloud, Database, Mail, Search, Workflow } from 'lucide-react'
import apollo, { dataProviders } from './apollo'
import gmail from './gmail'
import googleCalendar from './google-calendar'
import googleWorkspace from './google-workspace'
import hubspot from './hubspot'
import pipedrive from './pipedrive'
import salesforce from './salesforce'

/** Integration status per WEBSITE_SPEC.md §2 (CRM push sync is not finished). */
export const integrationStatus = {
  available: { label: 'Available', tone: 'ok' },
  connect: { label: 'Connect · sync coming', tone: 'warn' },
  soon: { label: 'Catalog · fetch coming', tone: 'neutral' },
}

/** Cards for the home/product integrations strip and the hub. */
export const integrations = [
  { name: 'Gmail', icon: Mail, status: 'available', href: '/integrations/gmail', text: 'Send and read replies from your own mailboxes.' },
  { name: 'Google Calendar', icon: Calendar, status: 'available', href: '/integrations/google-calendar', text: 'Find free slots and book with a Meet link.' },
  { name: 'Google Workspace', icon: Building2, status: 'available', href: '/integrations/google-workspace', text: 'Domain-wide delegation with four narrow scopes.' },
  { name: 'HubSpot', icon: Database, status: 'connect', href: '/integrations/hubspot', text: 'Connect your portal today. Push sync is on the way.' },
  { name: 'Salesforce', icon: Cloud, status: 'connect', href: '/integrations/salesforce', text: 'Connect your org today. Push sync is on the way.' },
  { name: 'Pipedrive', icon: Workflow, status: 'connect', href: '/integrations/pipedrive', text: 'Connect your account today. Push sync is on the way.' },
  { name: 'Apollo & data providers', icon: Search, status: 'soon', href: '/integrations/apollo', text: 'Apollo, ZoomInfo, Lusha, Hunter, Clearbit and more.' },
]

/**
 * Integration detail pages (template T3, P032–P038). To add one, create
 * content/integrations/<slug>.js (copy gmail.js) and add it below.
 */
export const integrationDetailPages = [gmail, googleCalendar, googleWorkspace, hubspot, salesforce, pipedrive, apollo]

/** Categories for the hub filter (P031). */
export const integrationCategories = [
  { id: 'all', label: 'All' },
  { id: 'google', label: 'Email & calendar' },
  { id: 'crm', label: 'CRM' },
  { id: 'data', label: 'Lead data' },
]

const categoryByStatusName = {
  Gmail: 'google',
  'Google Calendar': 'google',
  'Google Workspace': 'google',
  HubSpot: 'crm',
  Salesforce: 'crm',
  Pipedrive: 'crm',
}

/** Every tile on the hub: the seven integrations plus each data provider (all link to the Apollo page). */
export const hubTiles = [
  ...integrations
    .filter((card) => card.href !== '/integrations/apollo')
    .map((card) => ({ ...card, category: categoryByStatusName[card.name] })),
  ...dataProviders.map((name) => ({
    name,
    icon: Search,
    status: 'soon',
    href: '/integrations/apollo',
    text: `Import ${name} exports today. Direct fetch is coming soon.`,
    category: 'data',
  })),
]

export const integrationCardByHref = Object.fromEntries(integrations.map((card) => [card.href, card]))
