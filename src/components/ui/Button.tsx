"use client";

import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selva",
          {
            "bg-selva text-white hover:bg-bosque active:scale-[0.98]": variant === "primary",
            "bg-fondo-oscuro text-texto-claro hover:bg-bosque active:scale-[0.98]": variant === "secondary",
            "border-2 border-selva text-selva hover:bg-selva hover:text-white active:scale-[0.98]": variant === "outline",
            "text-selva hover:bg-selva/10 active:scale-[0.98]": variant === "ghost",
            "bg-terracota text-white hover:bg-terracota/90 active:scale-[0.98]": variant === "accent",
          },
          {
            "text-sm px-4 py-2": size === "sm",
            "text-sm px-6 py-3": size === "md",
            "text-base px-8 py-4": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
