import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

const spinnerVariants = cva(
  "animate-spin shrink-0 motion-reduce:animate-[spin_1.5s_linear_infinite]",
  {
    variants: {
      size: {
        sm: "size-3",
        md: "size-4",
        lg: "size-6",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

interface SpinnerProps
  extends Omit<React.ComponentProps<"svg">, "children">,
    VariantProps<typeof spinnerVariants> {
  /** Visual size. Defaults to `md`. */
  size?: "sm" | "md" | "lg"
  /** Accessible name, rendered as `aria-label`. Defaults to "Loading". */
  label?: string
}

function Spinner({
  className,
  size = "md",
  label = "Loading",
  "aria-label": ariaLabel,
  ...props
}: SpinnerProps) {
  return (
    <Loader2Icon
      data-slot="spinner"
      data-size={size}
      role="status"
      aria-label={ariaLabel ?? label}
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  )
}

export { Spinner, spinnerVariants }
export type { SpinnerProps }
