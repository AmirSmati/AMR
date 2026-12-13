import Link from "next/link"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const linkButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 active:translate-y-[1px] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover shadow-tier-1 hover:shadow-tier-2 rounded-md border border-transparent",
        outline: "border-border bg-background hover:bg-muted hover:text-foreground rounded-md",
        ghost: "hover:bg-muted hover:text-foreground rounded-md",
      },
      size: {
        default: "h-10 gap-1.5 px-4",
        sm: "h-8 gap-1 px-3 text-sm",
        lg: "h-12 gap-2 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

interface LinkButtonProps extends React.ComponentProps<typeof Link>, VariantProps<typeof linkButtonVariants> {}

export function LinkButton({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(linkButtonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </Link>
  )
}