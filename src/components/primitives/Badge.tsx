import { cva, type VariantProps } from 'class-variance-authority'

const badgeVariants = cva(
  'rounded-full border border-current px-2 py-0.5 text-xs font-medium whitespace-nowrap',
  {
    variants: {
      tone: {
        positive: 'text-tone-positive',
        caution: 'text-tone-caution',
        neutral: 'text-tone-neutral',
      },
    },
    defaultVariants: { tone: 'neutral' },
  }
)

export type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>['tone']>

interface BadgeProps
  extends React.ComponentProps<'span'>,
    VariantProps<typeof badgeVariants> {
  children: React.ReactNode
}

export const Badge = ({ tone, className, children, ...props }: BadgeProps) => (
  <span className={badgeVariants({ tone, className })} {...props}>
    {children}
  </span>
)
