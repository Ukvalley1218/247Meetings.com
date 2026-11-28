import { Check, Lock, Minus } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const roles = ['Owner', 'Admin', 'Manager', 'Member']
const rows = [
  { label: 'Launch campaigns', values: [true, true, true, false] },
  { label: 'Approve drafts', values: [true, true, true, true] },
  { label: 'Change autonomy level', values: [true, true, false, false] },
  { label: 'Connect mailboxes', values: [true, true, false, false] },
  { label: 'Invite teammates', values: [true, true, false, false] },
]

export default function TeamMock() {
  return (
    <MockWindow title="Team · Roles" label="Example permission matrix for owner, admin, manager and member roles, with two-factor authentication required">
      <div className="overflow-hidden rounded-lg border border-border bg-bg">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border text-muted">
              <th className="px-3 py-2 text-left font-semibold">Permission</th>
              {roles.map((role) => (
                <th key={role} className="px-1 py-2 font-semibold">
                  {role}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-border">
                <td className="px-3 py-2">{row.label}</td>
                {row.values.map((value, i) => (
                  <td key={i} className="px-1 py-2 text-center">
                    {value ? <Check className="mx-auto size-3.5 text-accent" /> : <Minus className="mx-auto size-3.5 text-faint" />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-border bg-bg px-3 py-2">
        <span className="inline-flex items-center gap-2 text-xs font-medium">
          <Lock className="size-3.5 text-accent" /> Two-factor authentication
        </span>
        <Badge tone="ok">Authenticator app + backup codes</Badge>
      </div>
    </MockWindow>
  )
}
