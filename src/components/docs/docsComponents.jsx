/* eslint-disable react-refresh/only-export-components -- exports the MDX component map for docs */
import { ArrowLeftRight, Bot, Plug, Server, Sparkles } from 'lucide-react'
import { mdxComponents } from '@/components/article/mdxComponents'
import CopyButton from '@/components/ui/CopyButton'
import { cn } from '@/lib/cn'

function textOf(node) {
  if (typeof node === 'string') return node
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (node?.props?.children) return textOf(node.props.children)
  return ''
}

/** Fenced code block with language label and copy button (WEBSITE_SPEC.md §6 T12). */
function CodeBlock({ children }) {
  const code = textOf(children).replace(/\n$/, '')
  const language = children?.props?.className?.replace('language-', '') ?? 'text'
  return (
    <div className="overflow-hidden rounded-card border border-border bg-surface-2">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-1.5">
        <span className="font-mono text-xs uppercase text-muted">{language}</span>
        <CopyButton text={code} className="h-8" />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[0.85rem] leading-relaxed">{children}</pre>
    </div>
  )
}

const methodTones = {
  GET: 'bg-ok-soft text-ok-text',
  POST: 'bg-accent-soft text-accent',
  PATCH: 'bg-warn-soft text-warn-text',
  PUT: 'bg-warn-soft text-warn-text',
  DELETE: 'bg-danger-soft text-danger-text',
}

/** One REST endpoint: method pill, path, title, optional notes. */
function ApiEndpoint({ method = 'GET', path, title, children }) {
  return (
    <div className="rounded-card border border-border bg-surface p-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className={cn('rounded-md px-2 py-0.5 font-mono text-xs font-bold', methodTones[method] ?? methodTones.GET)}>{method}</span>
        <code className="break-all font-mono text-sm font-semibold" style={{ background: 'none', padding: 0 }}>
          {path}
        </code>
      </div>
      {title && <p className="mt-2 font-semibold text-fg">{title}</p>}
      {children && <div className="mt-1 text-[0.95rem] text-muted [&>p+p]:mt-2">{children}</div>}
    </div>
  )
}

const diagramNodes = [
  { icon: Sparkles, label: 'AI assistant', sub: 'MCP client' },
  { icon: Plug, label: 'MCP server', sub: 'Planned' },
  { icon: Server, label: '247Meetings API', sub: 'Org-scoped tokens' },
  { icon: Bot, label: 'Nova', sub: 'Agent worker' },
]

/** AI client ⇄ MCP server ⇄ 247Meetings API ⇄ Nova worker (WEBSITE_SPEC.md §8.1). */
function McpDiagram() {
  return (
    <figure aria-label="Architecture: an AI assistant connects to the planned MCP server, which calls the 247Meetings API, which drives the Nova agent" className="rounded-[16px] border border-border bg-surface p-5 shadow-card">
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        {diagramNodes.map((node, i) => {
          const Icon = node.icon
          return (
            <div key={node.label} className="flex flex-1 flex-col items-center gap-2 sm:flex-row">
              <div className="flex w-full flex-1 flex-col items-center rounded-card border border-accent-line bg-accent-soft/50 px-3 py-4 text-center">
                <Icon aria-hidden="true" className="size-6 text-accent" />
                <p className="mt-2 text-sm font-bold text-fg">{node.label}</p>
                <p className="text-xs text-muted">{node.sub}</p>
              </div>
              {i < diagramNodes.length - 1 && <ArrowLeftRight aria-hidden="true" className="size-5 shrink-0 rotate-90 text-faint sm:rotate-0" />}
            </div>
          )
        })}
      </div>
    </figure>
  )
}

export const docsComponents = { ...mdxComponents, pre: CodeBlock, ApiEndpoint, McpDiagram }
