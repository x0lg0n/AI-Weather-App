import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(date, locale = 'en-US', options = {}) {
  return new Date(date).toLocaleDateString(locale, options);
}