import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Cuts long text at the end of a word. */
export const shorten = (text: string, limit: number) =>
    text.length <= limit
        ? text
        : `${text.slice(0, text.lastIndexOf(" ", limit)).replace(/[,.;:]$/, "")}…`;
