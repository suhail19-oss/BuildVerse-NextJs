"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-brand-hover",

        secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-accent",

        destructive: "border-destructive/20 bg-destructive/10 text-destructive",

        outline:
          "border-border bg-transparent text-foreground [a]:hover:bg-muted",

        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",

        link: "text-brand-light underline-offset-4 hover:underline",

        brand: "border-brand/25 bg-brand/10 text-brand-light",

        success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",

        warning: "border-amber-500/20 bg-amber-500/10 text-amber-400",

        info: "border-sky-500/20 bg-sky-500/10 text-sky-400",
      },

      size: {
        sm: "px-2 py-0.5 text-[10px]",
        default: "px-2.5 py-1 text-xs",
        lg: "gap-2 px-4 py-2 text-sm [&>svg]:size-4",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  size = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",

    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant, size }), className),
      },
      props,
    ),

    render,

    state: {
      slot: "badge",
      variant,
      size,
    },
  });
}

export { Badge, badgeVariants };
