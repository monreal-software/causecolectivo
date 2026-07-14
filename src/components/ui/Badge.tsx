"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info";
  className?: string;
}

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider",
        {
          "bg-selva/10 text-selva": variant === "default",
          "bg-primavera/15 text-selva": variant === "success",
          "bg-arena/20 text-terracota": variant === "warning",
          "bg-red-100 text-red-700": variant === "danger",
          "bg-rio/15 text-rio": variant === "info",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
