import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/cn'
import SmartLink from './SmartLink'

const variants = {
  primary:
    'bg-accent text-on-accent hover:-translate-y-0.5 hover:bg-accent-2 hover:shadow-[0_14px_34px_-10px_var(--accent)]',
  secondary: 'border border-border-strong bg-transparent text-fg hover:-translate-y-0.5 hover:border-fg',
  ghost: 'text-fg hover:bg-surface-2',
  /** For use on inverted (bg-fg) surfaces such as the CTA band. */
  inverse: 'border border-bg/40 text-bg hover:bg-bg/10',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-12 px-6 text-base',
}

/** Renders a link when `href` is set, otherwise a <button>. */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className,
  children,
  ...props
}) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,border-color,box-shadow,translate,scale] duration-[350ms] ease-[var(--ease)] active:scale-[0.98]',
    'disabled:cursor-not-allowed disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  )
  const content = (
    <>
      {children}
      {Icon && (
        <Icon aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </>
  )

  if (href) {
    const isCta = href === '/demo' || href.includes('/register')
    const onClick = (event) => {
      if (isCta) trackEvent('cta_click', { href })
      props.onClick?.(event)
    }
    return (
      <SmartLink href={href} className={classes} {...props} onClick={onClick}>
        {content}
      </SmartLink>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}
