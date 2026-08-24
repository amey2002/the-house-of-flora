import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-[11px] tracking-[0.22em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-h-11 px-5",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--forest)] text-[var(--ivory)] hover:bg-[var(--forest-deep)]",
        gold: "bg-[var(--gold)] text-[var(--charcoal)] hover:bg-[var(--gold-soft)]",
        outline:
          "border border-[var(--gold)] text-[var(--forest)] bg-transparent hover:bg-[var(--ivory-deep)]",
        ghost: "text-[var(--charcoal)] hover:text-[var(--forest)]",
        inverse: "bg-[var(--ivory)] text-[var(--forest)] hover:bg-white",
        danger: "bg-[var(--burgundy)] text-white hover:opacity-90",
      },
      size: {
        default: "h-11",
        sm: "h-10 text-[10px]",
        lg: "h-12 px-8",
        icon: "h-11 w-11 px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
  );
}
