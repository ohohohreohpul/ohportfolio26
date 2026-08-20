import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** shadcn's class combiner, expected by registry components at `@/lib/utils`. */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));
