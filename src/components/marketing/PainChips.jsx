import { CircleAlert } from 'lucide-react'
import { useI18n } from '@/hooks/useI18n'

/** "Sound familiar?" pain points shown under a hero. */
export default function PainChips({ pains }) {
  const { t } = useI18n()
  return (
    <ul aria-label={t('pain.soundsFamiliar', 'Sound familiar?')} className="mt-6 flex flex-wrap gap-2">
      {pains.map((pain) => (
        <li
          key={pain}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted"
        >
          <CircleAlert aria-hidden="true" className="size-3.5 text-warn" />
          {pain}
        </li>
      ))}
    </ul>
  )
}
