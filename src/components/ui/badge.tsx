import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-blue-500/15 text-blue-500 ring-1 ring-blue-500/30",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "bg-red-500/15 text-red-500 ring-1 ring-red-500/30",
        success: "bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30",
        warning: "bg-amber-500/15 text-amber-600 ring-1 ring-amber-500/30",
        outline: "border border-border text-foreground",
        purple: "bg-purple-500/15 text-purple-500 ring-1 ring-purple-500/30",
        cyan: "bg-cyan-500/15 text-cyan-500 ring-1 ring-cyan-500/30",
        orange: "bg-orange-500/15 text-orange-500 ring-1 ring-orange-500/30",
        gray: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
