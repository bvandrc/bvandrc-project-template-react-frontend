import { cn } from '@/lib/cn'

export const Card = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div
    className={cn('rounded-xl border border-border bg-surface p-5', className)}
    {...props}
  />
)
