import { Database } from 'lucide-react'
import { crmPage } from './crm'

/** P035 · /integrations/hubspot · template T3 · status: connect; push sync coming */
export default crmPage({
  slug: 'hubspot',
  name: 'HubSpot',
  icon: Database,
  account: 'portal',
  people: 'contacts',
  meetings: 'meetings',
  activity: 'timeline activity',
  related: ['salesforce', 'pipedrive', 'gmail'],
})
