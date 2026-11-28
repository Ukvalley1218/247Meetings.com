import ActivityFeedMock from './ActivityFeedMock'
import ApprovalsMock from './ApprovalsMock'
import AutonomyMock from './AutonomyMock'
import BookingsMock from './BookingsMock'
import CampaignMock from './CampaignMock'
import DashboardMock from './DashboardMock'
import DomainHealthMock from './DomainHealthMock'
import EmailDraftMock from './EmailDraftMock'
import HandoffMock from './HandoffMock'
import HeroFlow from './HeroFlow'
import ImportMock from './ImportMock'
import IncidentsMock from './IncidentsMock'
import McpChatMock from './McpChatMock'
import PersonaMock from './PersonaMock'
import RampUpMock from './RampUpMock'
import RepliesMock from './RepliesMock'
import RoutingMock from './RoutingMock'
import SequenceMock from './SequenceMock'
import SlotsThreadMock from './SlotsThreadMock'
import SuppressionMock from './SuppressionMock'
import TeamMock from './TeamMock'
import TrackingMock from './TrackingMock'

/**
 * Product visuals by name, so content files can say `visual: 'replies'`
 * instead of importing components.
 */
const mocks = {
  activity: ActivityFeedMock,
  approvals: ApprovalsMock,
  autonomy: AutonomyMock,
  bookings: BookingsMock,
  campaign: CampaignMock,
  dashboard: DashboardMock,
  domainHealth: DomainHealthMock,
  draft: EmailDraftMock,
  flow: HeroFlow,
  handoff: HandoffMock,
  import: ImportMock,
  incidents: IncidentsMock,
  mcp: McpChatMock,
  persona: PersonaMock,
  rampUp: RampUpMock,
  replies: RepliesMock,
  routing: RoutingMock,
  sequence: SequenceMock,
  slots: SlotsThreadMock,
  suppression: SuppressionMock,
  team: TeamMock,
  tracking: TrackingMock,
}

export function MockByName({ name }) {
  const Mock = mocks[name]
  if (!Mock) {
    if (import.meta.env.DEV) throw new Error(`Unknown mock "${name}". Add it to components/mocks/index.jsx.`)
    return null
  }
  return <Mock />
}
