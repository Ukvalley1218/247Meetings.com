import Badge from '@/components/ui/Badge'

/**
 * Simple responsive table for content pages.
 * `columns`: string[]; `rows`: cell[][] where a cell is a string or { text, tone } (rendered as a badge).
 * The first column is the row header.
 */
export default function DataTable({ caption, columns, rows }) {
  return (
    <div className="overflow-x-auto rounded-card border border-border bg-bg shadow-card">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-border bg-surface-2">
            {columns.map((column) => (
              <th key={column} scope="col" className="px-5 py-3 text-xs font-semibold text-muted">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-border transition-colors hover:bg-surface">
              {row.map((cell, c) => {
                const content = typeof cell === 'object' ? <Badge tone={cell.tone}>{cell.text}</Badge> : cell
                return c === 0 ? (
                  <th key={c} scope="row" className="px-5 py-3.5 font-semibold">
                    {content}
                  </th>
                ) : (
                  <td key={c} className="px-5 py-3.5 leading-relaxed text-muted">
                    {content}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
