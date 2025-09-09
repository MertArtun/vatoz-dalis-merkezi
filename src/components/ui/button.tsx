import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-250 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 transform-gpu",
  {
    variants: {
      variant: {
        default: "bg-brand-primary-500 text-white hover:bg-brand-primary-600 hover:shadow-button-hover hover:-translate-y-0.5 active:bg-brand-primary-700 active:translate-y-0 active:shadow-button-active dark:bg-brand-primary-600 dark:hover:bg-brand-primary-500",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:shadow-button-hover hover:-translate-y-0.5 active:translate-y-0 active:shadow-button-active",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:shadow-sm",
        secondary:
          "bg-brand-secondary-400 text-white hover:bg-brand-secondary-500 hover:shadow-button-hover hover:-translate-y-0.5 active:bg-brand-secondary-600 active:translate-y-0 active:shadow-button-active dark:bg-brand-secondary-600 dark:hover:bg-brand-secondary-500",
        accent:
          "bg-brand-accent-500 text-white hover:bg-brand-accent-600 hover:shadow-button-hover hover:-translate-y-0.5 active:bg-brand-accent-700 active:translate-y-0 active:shadow-button-active dark:bg-brand-accent-600 dark:hover:bg-brand-accent-500",
        ghost: "hover:bg-accent hover:text-accent-foreground hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0",
        link: "text-brand-primary-500 underline-offset-4 hover:underline hover:text-brand-primary-600 dark:text-brand-primary-400 dark:hover:text-brand-primary-300",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
