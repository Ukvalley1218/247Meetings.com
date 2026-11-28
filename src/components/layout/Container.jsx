import { cn } from '@/lib/cn'

/** 1200px max content width with 16px (mobile) / 24px gutters. */
export default function Container({ as: Tag = 'div', className, children, ...props }) {
  return (
    <Tag className={cn('mx-auto w-full max-w-[1248px] px-4 md:px-6', className)} {...props}>
      {children}
    </Tag>
  )
}
