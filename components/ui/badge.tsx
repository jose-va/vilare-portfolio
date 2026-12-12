import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        glass: "border-surface/80 bg-surface/60 text-foreground/80 backdrop-blur-md shadow-[inset_0_1px_0_white]",
        outline: "border-border text-muted-foreground",
        sky: "border-sky-glow/40 bg-accent/70 text-accent-foreground",
      },
    },
    defaultVariants: { variant: "glass" },
  },
);

function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
