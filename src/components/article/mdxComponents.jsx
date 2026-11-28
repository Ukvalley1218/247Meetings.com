/* eslint-disable react-refresh/only-export-components -- exports the MDX component map, not a single component */
import { ArrowRight, CircleCheck, Info, Lightbulb, Mail } from 'lucide-react'
import Button from '@/components/ui/Button'
import SmartLink from '@/components/ui/SmartLink'
import { site } from '@/content/site'
import { slugify } from '@/lib/slugify'

function textOf(children) {
  if (typeof children === 'string') return children
  if (Array.isArray(children)) return children.map(textOf).join('')
  if (children?.props?.children) return textOf(children.props.children)
  return ''
}

/** Headings get stable ids so the table of contents can link to them. */
function H2({ children }) {
  return <h2 id={slugify(textOf(children))}>{children}</h2>
}

function H3({ children }) {
  return <h3 id={slugify(textOf(children))}>{children}</h3>
}

function A({ href = '', children }) {
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  return <SmartLink href={href}>{children}</SmartLink>
}

/** Inline call to action, placed after section 2 of every article (WEBSITE_SPEC.md §6 T10). */
function InlineCta({ title = 'Let Nova run this for you', text = 'Nova writes, follows up, answers replies and books meetings, with you in control.' }) {
  return (
    <aside className="my-10 rounded-[16px] border border-accent-line bg-accent-soft p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
      <div>
        <p className="text-lg font-bold text-fg">{title}</p>
        <p className="mt-1 text-sm text-muted">{text}</p>
      </div>
      <Button href={site.demoPath} icon={ArrowRight} className="mt-4 shrink-0 sm:mt-0">
        Book a demo
      </Button>
    </aside>
  )
}

/** Highlighted tip. */
function Tip({ title = 'Tip', children }) {
  return (
    <aside className="flex gap-3 rounded-card border border-accent-line bg-surface p-5">
      <Lightbulb aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
      <div>
        <p className="font-semibold text-fg">{title}</p>
        <div className="mt-1 text-[0.95rem] text-muted [&>p+p]:mt-2">{children}</div>
      </div>
    </aside>
  )
}

/** Note for warnings and caveats. */
function Note({ title = 'Note', children }) {
  return (
    <aside className="flex gap-3 rounded-card border border-warn bg-warn-soft p-5">
      <Info aria-hidden="true" className="mt-1 size-5 shrink-0 text-warn-text" />
      <div>
        <p className="font-semibold text-warn-text">{title}</p>
        <div className="mt-1 text-[0.95rem] text-fg [&>p+p]:mt-2">{children}</div>
      </div>
    </aside>
  )
}

/** Sample email, always labelled Example (WEBSITE_SPEC.md §10). */
function EmailExample({ subject, from = 'You', to = 'Prospect', children }) {
  return (
    <figure className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="flex min-w-0 items-center gap-2 text-sm font-semibold">
          <Mail aria-hidden="true" className="size-4 shrink-0 text-accent" />
          <span className="truncate">{subject}</span>
        </span>
        <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-xs text-muted">Example</span>
      </div>
      <p className="border-b border-border px-4 py-2 text-xs text-muted">
        {from} → {to}
      </p>
      <div className="space-y-3 px-4 py-4 text-[0.95rem] leading-relaxed [&_p]:text-fg">{children}</div>
    </figure>
  )
}

/** Bulleted summary box. */
function KeyTakeaways({ items }) {
  return (
    <aside className="rounded-[16px] border border-border bg-surface p-6 shadow-card">
      <p className="text-lg font-bold text-fg">Key takeaways</p>
      <ul className="mt-4 space-y-2.5" style={{ listStyle: 'none', paddingLeft: 0 }}>
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <CircleCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-ok" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export const mdxComponents = { h2: H2, h3: H3, a: A, InlineCta, Tip, Note, EmailExample, KeyTakeaways }
