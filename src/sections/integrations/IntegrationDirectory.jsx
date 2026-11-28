import { useId, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import Section from '@/components/layout/Section'
import IntegrationCard from '@/components/marketing/IntegrationCard'
import Badge from '@/components/ui/Badge'
import SmartLink from '@/components/ui/SmartLink'
import { dataProviders } from '@/content/integrations/apollo'
import { cn } from '@/lib/cn'

const categoryByName = {
  Gmail: 'google',
  'Google Calendar': 'google',
  'Google Workspace': 'google',
  HubSpot: 'crm',
  Salesforce: 'crm',
  Pipedrive: 'crm',
}

/** Every tile on the hub: the integrations (translated) plus each data provider. */
function buildTiles(integrations, providerText) {
  return [
    ...integrations
      .filter((card) => card.href !== '/integrations/apollo')
      .map((card) => ({ ...card, category: categoryByName[card.name] })),
    ...dataProviders.map((name) => ({
      name,
      icon: Search,
      status: 'soon',
      href: '/integrations/apollo',
      text: providerText.replace('{name}', name),
      category: 'data',
    })),
  ]
}

/** Filterable, searchable grid of every integration (P031 hub). */
export default function IntegrationDirectory({ legend, labels, integrations, statuses, categories }) {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const searchId = useId()

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return buildTiles(integrations, labels.dataProviderText).filter(
      (tile) =>
        (category === 'all' || tile.category === category) &&
        (!q || `${tile.name} ${tile.text}`.toLowerCase().includes(q)),
    )
  }, [category, query, integrations, labels])

  return (
    <Section id="directory">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label={labels.filterLabel} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={category === cat.id}
              onClick={() => setCategory(cat.id)}
              className={cn(
                'h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors',
                category === cat.id
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-border bg-surface text-muted hover:border-border-strong hover:text-fg',
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div className="relative md:w-72">
          <label htmlFor={searchId} className="sr-only">
            {labels.searchLabel}
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-faint" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="h-10 w-full rounded-full border border-border-strong bg-surface pl-10 pr-10 text-sm placeholder:text-faint focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={labels.clearSearch}
              className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-surface-2"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted">
        {results.length} {results.length === 1 ? labels.integrationOne : labels.integrationMany}
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((tile) => (
            <li key={tile.name} className="animate-panel">
              <IntegrationCard {...tile} statusLabel={statuses[tile.status].label} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-card border border-dashed border-border-strong p-10 text-center">
          <p className="font-semibold">{labels.noMatch.replace('{query}', query)}</p>
          <p className="mt-2 text-sm text-muted">
            {labels.csvLead}{' '}
            <SmartLink href="/features/lead-import" className="font-semibold text-accent hover:underline">
              {labels.importWizard}
            </SmartLink>
            . {labels.csvOther}{' '}
            <SmartLink href="/contact" className="font-semibold text-accent hover:underline">
              {labels.tellUs}
            </SmartLink>
            .
          </p>
        </div>
      )}

      <dl className="mt-10 grid gap-4 rounded-card border border-border bg-surface p-5 text-sm sm:grid-cols-3">
        {legend.map((item) => {
          const meta = statuses[item.status]
          return (
            <div key={item.status}>
              <dt>
                <Badge tone={meta.tone}>{meta.label}</Badge>
              </dt>
              <dd className="mt-2 text-muted">{item.text}</dd>
            </div>
          )
        })}
      </dl>
    </Section>
  )
}
