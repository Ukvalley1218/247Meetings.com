import EmailThread from '@/components/mocks/EmailThread'
import Reveal from './Reveal'
import { useI18n } from '@/hooks/useI18n'

/** Sample email thread on the left, numbered "why it works" notes on the right. */
export default function ThreadShowcase({ thread }) {
  const { t } = useI18n()
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <Reveal variant="left" className="min-w-0">
        <EmailThread thread={thread} />
      </Reveal>
      <div className="min-w-0">
        <h3 className="text-xl font-bold">{t('thread.why', 'Why this thread works')}</h3>
        <ol className="mt-6 space-y-5">
          {thread.notes.map((note, i) => (
            <Reveal as="li" key={note.title} variant="right" delay={i * 90} className="flex gap-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-on-accent">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold">{note.title}</p>
                <p className="mt-1 leading-relaxed text-muted">{note.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  )
}
