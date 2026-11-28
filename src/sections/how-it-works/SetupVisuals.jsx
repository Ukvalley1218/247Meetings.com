import { Check, FileSpreadsheet, Mail, ShieldCheck, Users } from 'lucide-react'

/**
 * Small live visuals for the four setup steps. Each replays when its step becomes active
 * (the parent remounts it with a key). Pure CSS animations; static under reduced motion.
 * All data is example data.
 */
const delay = (s) => ({ animationDelay: `${s}s` })

function Panel({ title, example, children }) {
  return (
    <div className="glass rounded-[22px] p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-fg">{title}</p>
        <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">{example}</span>
      </div>
      {children}
    </div>
  )
}

function ConnectVisual({ text }) {
  const scopes = text.connect.scopes
  return (
    <Panel title={text.connect.title} example={text.example}>
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl border border-border-strong bg-surface-2 text-sm font-bold">G</span>
        <span aria-hidden="true" className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-border">
          <span className="setup-pulse absolute inset-y-0 w-1/3 rounded-full bg-accent" />
        </span>
        <span className="grid size-11 place-items-center rounded-xl bg-accent text-xs font-bold text-on-accent">247</span>
      </div>
      <ul className="space-y-2.5">
        {scopes.map((s, i) => (
          <li key={i} className="enter flex items-center gap-3 rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-sm" style={delay(0.2 + i * 0.25)}>
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ok-soft text-ok-text">
              <Check aria-hidden="true" className="size-3.5" />
            </span>
            {s}
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function DomainVisual({ text }) {
  const t = text.domain
  const checks = ['SPF', 'DKIM', 'DMARC', t.blacklists]
  return (
    <Panel title={t.title} example={text.example}>
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
        {checks.map((c, i) => (
          <li key={i} className="flex items-center justify-between bg-surface/60 px-4 py-3 text-sm">
            <span className="flex items-center gap-2.5 font-medium">
              <ShieldCheck aria-hidden="true" className="size-4 text-muted" />
              {c}
            </span>
            <span className="setup-pass rounded-full px-2.5 py-0.5 text-xs font-bold" style={delay(0.3 + i * 0.35)}>
              {i === 3 ? t.clear : t.pass}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-xs text-muted">
          <span>{t.ramp}</span>
          <span>{t.week}</span>
        </div>
        <span className="block h-1.5 overflow-hidden rounded-full bg-border">
          <span className="setup-grow block h-full w-1/4 origin-left rounded-full bg-accent" style={delay(1.6)} />
        </span>
      </div>
    </Panel>
  )
}

function PersonaVisual({ text }) {
  const t = text.persona
  const personas = t.items
  return (
    <Panel title={t.title} example={text.example}>
      <ul className="space-y-2.5">
        {personas.map((p, i) => (
          <li key={i} className="enter flex items-start gap-3 rounded-xl border border-border bg-surface/60 p-3.5" style={delay(0.2 + i * 0.3)}>
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
              <Users aria-hidden="true" className="size-4" />
            </span>
            <span className="min-w-0 text-sm">
              <span className="block font-semibold">{p.name}</span>
              <span className="block text-muted">{t.pain} {p.pain}</span>
              <span className="mt-1 inline-block rounded-full border border-border px-2 py-0.5 text-xs text-muted">{t.tone} {p.tone}</span>
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function ImportVisual({ text }) {
  const t = text.import
  const funnel = [
    { label: t.funnel[0], value: '1,200', width: '100%' },
    { label: t.funnel[1], value: '1,138', width: '86%' },
    { label: t.funnel[2], value: '1,104', width: '74%' },
    { label: t.funnel[3], value: '1,104', width: '74%' },
  ]
  return (
    <Panel title={t.title} example={text.example}>
      <div className="mb-4 flex items-center gap-2 text-sm text-muted">
        <FileSpreadsheet aria-hidden="true" className="size-4 text-accent" />
        {t.mapped}
        <Mail aria-hidden="true" className="ml-auto size-4" />
      </div>
      <ul className="space-y-2.5">
        {funnel.map((f, i) => (
          <li key={i}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-muted">{f.label}</span>
              <span className="font-semibold tabular-nums">{f.value}</span>
            </div>
            <span className="block h-2 overflow-hidden rounded-full bg-border">
              <span
                className="setup-grow block h-full origin-left rounded-full"
                style={{ width: f.width, backgroundColor: i === 3 ? 'var(--ok)' : 'var(--accent)', ...delay(0.2 + i * 0.3) }}
              />
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

const visuals = [ConnectVisual, DomainVisual, PersonaVisual, ImportVisual]

/** The live visual for setup step `index` (0–3). */
export default function SetupVisual({ index, text }) {
  const Visual = visuals[index]
  return Visual ? <Visual text={text} /> : null
}
