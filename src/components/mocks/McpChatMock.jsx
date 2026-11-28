import { Plug } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

function ToolCall({ name, kind }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-[11px]">
      <Plug className="size-3 text-accent" />
      {name}
      <span className="text-faint">· {kind}</span>
    </span>
  )
}

export default function McpChatMock() {
  return (
    <MockWindow title="AI assistant · connected to 247Meetings" label="Concept: an AI assistant uses planned 247Meetings MCP tools to list replies that need a human and to launch a campaign after confirmation">
      <div className="mb-3 flex justify-end">
        <Badge tone="warn">Concept · early access</Badge>
      </div>
      <div className="space-y-3 text-[13px]">
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-3 py-2 text-on-accent">
          Show replies from the last 24h that need a human.
        </p>
        <div className="max-w-[90%] space-y-2">
          <ToolCall name="list_handoffs" kind="read" />
          <p className="rounded-2xl rounded-bl-sm border border-border bg-bg px-3 py-2">
            Three replies need you: James W. asked for a call, Mark R. mentioned legal, and Elena V. asked for pricing outside your playbook.
          </p>
        </div>
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-3 py-2 text-on-accent">
          Launch the fintech-CFO campaign at autonomy level 2.
        </p>
        <div className="max-w-[90%] space-y-2">
          <ToolCall name="launch_campaign" kind="write · needs confirm" />
          <p className="rounded-2xl rounded-bl-sm border border-border bg-bg px-3 py-2">
            Ready to launch to 2,140 leads at Level 2. Confirm?
          </p>
        </div>
      </div>
    </MockWindow>
  )
}
