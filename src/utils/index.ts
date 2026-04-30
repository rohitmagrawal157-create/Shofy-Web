import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export const fmt = (n: number): string =>
  '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export const pct = (price: number, old: number): number =>
  Math.round(((old - price) / old) * 100)

export const slugify = (s: string): string =>
  s.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

export const truncate = (s: string, max: number): string =>
  s.length <= max ? s : s.slice(0, max) + '…'

export function starArray(rating: number): ('full' | 'half' | 'empty')[] {
  const stars: ('full' | 'half' | 'empty')[] = []
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars.push('full')
    else if (i === Math.ceil(rating) && rating % 1 >= 0.5) stars.push('half')
    else stars.push('empty')
  }
  return stars
}
