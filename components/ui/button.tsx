"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap outline-none select-none transition-all duration-200 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 motion-reduce:transition-none motion-reduce:transform-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-sm hover:bg-brand-hover",

        outline:
          "border-border bg-transparent text-foreground hover:border-input hover:bg-accent aria-expanded:bg-accent",

        secondary:
          "bg-secondary text-secondary-foreground hover:bg-accent aria-expanded:bg-accent",

        ghost:
          "text-muted-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted",

        destructive:
          "border-destructive/20 bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:ring-destructive/20",

        link: "text-brand-light underline-offset-4 hover:underline",

        gradient:
          "bg-linear-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-brand/20 hover:from-violet-500 hover:to-purple-500",
      },

      size: {
        xs: "h-7 gap-1 rounded-md px-2 text-xs [&_svg:not([class*='size-'])]:size-3",

        sm: "h-8 gap-1.5 rounded-md px-3 text-xs",

        default: "h-10 px-4",

        lg: "h-12 rounded-xl px-6 text-sm font-semibold",

        xl: "h-14 rounded-xl px-8 text-base font-semibold",

        icon: "size-10",

        "icon-xs": "size-7 rounded-md [&_svg:not([class*='size-'])]:size-3",

        "icon-sm": "size-8 rounded-md",

        "icon-lg": "size-12 rounded-xl",

        "icon-xl": "size-14 rounded-xl",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
