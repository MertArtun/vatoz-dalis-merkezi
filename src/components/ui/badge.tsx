import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-250 ease-out focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transform-gpu",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-brand-primary-500 text-white hover:bg-brand-primary-600 hover:shadow-md hover:scale-105 active:scale-100 dark:bg-brand-primary-600 dark:hover:bg-brand-primary-500",
        secondary:
          "border-transparent bg-brand-secondary-100 text-brand-primary-700 hover:bg-brand-secondary-200 hover:shadow-md hover:scale-105 active:scale-100 dark:bg-brand-secondary-900 dark:text-brand-secondary-300 dark:hover:bg-brand-secondary-800",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80 hover:shadow-md hover:scale-105 active:scale-100",
        outline: "text-foreground border-border hover:bg-accent hover:text-accent-foreground hover:shadow-md hover:scale-105 active:scale-100",
        accent:
          "border-transparent bg-brand-accent-500 text-white hover:bg-brand-accent-600 hover:shadow-md hover:scale-105 active:scale-100 dark:bg-brand-accent-600 dark:hover:bg-brand-accent-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
