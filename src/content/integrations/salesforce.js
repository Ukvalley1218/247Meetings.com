import { Cloud } from 'lucide-react'
import { crmPage } from './crm'

/** P036 · /integrations/salesforce · template T3 · status: connect; push sync coming */
export default crmPage({
  slug: 'salesforce',
  name: 'Salesforce',
  icon: Cloud,
  account: 'org',
  people: 'leads and contacts',
  meetings: 'events',
  activity: 'activity history',
  related: ['hubspot', 'pipedrive', 'google-workspace'],
})
