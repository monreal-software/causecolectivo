import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatDateShort(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "short",
  }).format(date);
}

export function getMonthDay(dateString: string): { month: string; day: string } {
  const date = new Date(dateString);
  const month = new Intl.DateTimeFormat("es-CL", { month: "short" }).format(date);
  const day = new Intl.DateTimeFormat("es-CL", { day: "numeric" }).format(date);
  return { month: month.toUpperCase(), day };
}
