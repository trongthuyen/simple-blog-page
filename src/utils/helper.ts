import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function estimateReadingTime(
  input: string,
  wordsPerMinute = 200,
): string {
  if (!input) return '1m';

  const text = input
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return '1m';

  const words = text.split(' ').filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));

  if (minutes < 60) return `${minutes}m`;

  const hours = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `${hours}h` : `${hours}h${rem}`;
}
