import { Workflow } from 'lucide-react'
import { crmPage } from './crm'

/** P037 · /integrations/pipedrive · template T3 · status: connect; push sync coming */
export default crmPage({
  slug: 'pipedrive',
  name: 'Pipedrive',
  icon: Workflow,
  account: 'account',
  people: 'persons',
  meetings: 'activities',
  activity: 'email history',
  related: ['hubspot', 'salesforce', 'apollo'],
})
