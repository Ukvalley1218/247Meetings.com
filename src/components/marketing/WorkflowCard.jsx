import { Bot, UserRound, Zap } from 'lucide-react'
import IconTile from '@/components/ui/IconTile'
import { spotlightHandlers } from '@/lib/spotlight'
import { useI18n } from '@/hooks/useI18n'
import { cn } from '@/lib/cn'

const actors = {
  trigger: { label: 'When', icon: Zap, className: 'bg-warn-soft text-warn-text' },
  nova: { label: 'Nova', icon: Bot, className: 'bg-accent-soft text-accent' },
  you: { label: 'You', icon: UserRound, className: 'bg-ok-soft text-ok-text' },
}

/**
 * One workflow: a title, a short text, and the hand-offs between trigger, Nova and you.
 * `steps`: [{ who: 'trigger' | 'nova' | 'you', text }]
 */
export default function WorkflowCard({ number, icon, title, text, steps }) {
  const { t } = useI18n()
  const labels = { trigger: t('workflow.when', 'When'), nova: 'Nova', you: t('workflow.you', 'You') }
  return (
    <div
      className="spotlight flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
      {...spotlightHandlers}
    >
      <div className="flex items-start justify-between gap-3">
        <IconTile icon={icon} />
        <span aria-hidden="true" className="text-3xl font-semibold leading-none text-surface-3">
          0{number}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-bold">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{text}</p>
      <ol className="relative mt-5 space-y-2.5 border-t border-border pt-5">
        {steps.map((step, i) => {
          const actor = actors[step.who]
          const Icon = actor.icon
          return (
            <li key={i} className="flex items-start gap-3 text-sm">
              <span className={cn('inline-flex w-[72px] shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold', actor.className)}>
                <Icon aria-hidden="true" className="size-3" />
                {labels[step.who]}
              </span>
              <span className="leading-snug">{step.text}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
