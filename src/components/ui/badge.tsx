import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "gold" | "inorganic" | "organic";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variantClasses = {
    default: "bg-tint text-white border-transparent",
    secondary: "bg-slate-100 text-slate-800 border-transparent",
    destructive: "bg-red-50 text-red-700 border-red-200",
    outline: "text-slate-800 border-slate-200",
    gold: "bg-slate-100 text-primary border-slate-200 font-bold",
    inorganic: "bg-tint/10 text-tint border-tint/20 font-bold",
    organic: "bg-emerald-50 text-emerald-800 border-emerald-200 font-bold",
  }[variant];

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variantClasses,
        className
      )}
      {...props}
    />
  );
}

export { Badge };
