import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Joins class names; a later class replaces an earlier one that sets the same
 * thing, so `cn('px-2', 'px-4')` gives `px-4`. For server components only:
 * in a client component it would send tailwind-merge, about 9 kB, to every
 * visitor. Use clsx there.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
