import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7E8C] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default:
          "bg-[#0A7E8C] text-white shadow-sm hover:bg-[#096B78] rounded-xl",
        destructive:
          "bg-[#E8735A] text-white shadow-sm hover:bg-[#D96651] rounded-xl",
        outline:
          "border-2 border-[#B0B3B8] bg-white shadow-sm hover:bg-[#FAF7F2] hover:border-[#0A7E8C] rounded-xl",
        secondary:
          "bg-[#FAF7F2] text-[#2C2C2E] shadow-sm hover:bg-[#F0EDE8] rounded-xl",
        ghost: "hover:bg-[#FAF7F2] hover:text-[#0A7E8C] rounded-xl",
        link: "text-[#0A7E8C] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-10 rounded-xl px-4 text-xs",
        lg: "h-14 rounded-xl px-8 text-base",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    (<Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />)
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }