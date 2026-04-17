// src/lib/utils.ts

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names conditionally.
 * - clsx handles conditional logic
 * - twMerge ensures Tailwind classes don't conflict
 */
export function cn(...inputs: Parameters<typeof clsx>) {
  return twMerge(clsx(inputs));
}

/**
 * Generate a unique ID for tasks.
 * Example: "task-abc123"
 */
export function generateId(prefix: string = "task"): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Format a date string into a readable format.
 * Example: "2026-04-17" → "April 17, 2026"
 */
export function formatDate(date?: string): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
