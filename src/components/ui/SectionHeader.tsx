"use client";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  className,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight text-balance",
          light ? "text-white" : "text-fondo-oscuro"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg max-w-2xl leading-relaxed",
            align === "center" && "mx-auto",
            light ? "text-verde-suave" : "text-texto-secundario"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-6 h-1 w-16 rounded-full",
          align === "center" && "mx-auto",
          light ? "bg-terracota" : "bg-primavera"
        )}
      />
    </div>
  );
}
