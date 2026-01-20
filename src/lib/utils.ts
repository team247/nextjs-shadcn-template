import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn = "classnames" - Utility to merge Tailwind CSS classes
 * Handles conditional classes and resolves Tailwind conflicts
 *
 * @example
 * cn("px-2 py-1", isActive && "bg-primary", className)
 * cn("text-sm", { "font-bold": isBold, "text-red-500": hasError })
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
