import IconTile from '@/components/ui/IconTile'
import { spotlightHandlers } from '@/lib/spotlight'

/** Numbered step used in "How it works" flows. `stepLabel`: screen-reader prefix, "{n}" is the step number. */
export default function StepCard({ number, icon, title, text, stepLabel }) {
  return (
    <div
      className="spotlight group relative flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
      {...spotlightHandlers}
    >
      <div className="flex items-center justify-between">
        <IconTile icon={icon} className="transition-transform duration-300 group-hover:scale-110" />
        <span aria-hidden="true" className="text-4xl font-semibold leading-none text-surface-3 transition-colors duration-300 group-hover:text-accent-line">
          0{number}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-bold">
        <span className="sr-only">{stepLabel ? stepLabel.replace('{n}', number) : <>Step {number}: </>}</span>
        {title}
      </h3>
      <p className="mt-2 leading-relaxed text-muted">{text}</p>
    </div>
  )
}
