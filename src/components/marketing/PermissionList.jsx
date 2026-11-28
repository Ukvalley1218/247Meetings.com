import { ArrowRight, KeyRound } from 'lucide-react'
import SmartLink from '@/components/ui/SmartLink'
import Reveal from './Reveal'

/** Permission/scope disclosure. `items`: [{ scope, name, why }] */
export default function PermissionList({ items, note, noteLink }) {
  return (
    <div className="mx-auto max-w-3xl">
      <ul className="space-y-4">
        {items.map((item, i) => (
          <Reveal as="li" key={item.scope} delay={i * 90}>
            <div className="flex gap-4 rounded-card border border-border bg-surface p-5 shadow-card sm:p-6">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-warn-soft text-warn-text">
                <KeyRound aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <code className="break-all rounded bg-surface-2 px-2 py-0.5 font-mono text-xs text-accent">{item.scope}</code>
                <h3 className="mt-2 font-bold">{item.name}</h3>
                <p className="mt-1 leading-relaxed text-muted">
                  <span className="font-semibold text-fg">Why we need it: </span>
                  {item.why}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
      {note && (
        <p className="mt-6 text-center text-sm text-muted">
          {note}{' '}
          {noteLink && (
            <SmartLink href={noteLink.href} className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
              {noteLink.label}
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </SmartLink>
          )}
        </p>
      )}
    </div>
  )
}
