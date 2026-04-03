import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format price with locale-appropriate formatting
 */
export function formatPrice(
  amount: number,
  currency: string = 'RUB',
  locale: string = 'uk'
): string {
  const formatter = new Intl.NumberFormat(locale === 'uk' ? 'uk-UA' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  })
  return formatter.format(amount)
}

/**
 * Format a date for display
 */
export function formatDate(date: Date | string, locale: string = 'uk'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString(locale === 'uk' ? 'uk-UA' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Format date to ISO YYYY-MM-DD string
 */
export function toISODate(date: Date): string {
  return date.toISOString().split('T')[0]
}

/**
 * Calculate number of nights between two dates
 */
export function calculateNights(checkIn: Date, checkOut: Date): number {
  const diff = checkOut.getTime() - checkIn.getTime()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

/**
 * Get tomorrow's date
 */
export function getTomorrow(): Date {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  d.setHours(0, 0, 0, 0)
  return d
}

/**
 * Get date N days from now
 */
export function getDaysFromNow(days: number): Date {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(0, 0, 0, 0)
  return d
}

/**
 * Russian plural forms helper
 * declension(3, ['ніч', 'ночи', 'ночей']) => 'ночи'
 */
export function declension(count: number, forms: [string, string, string]): string {
  const abs = Math.abs(count) % 100
  const n = abs % 10
  if (abs > 10 && abs < 20) return forms[2]
  if (n > 1 && n < 5) return forms[1]
  if (n === 1) return forms[0]
  return forms[2]
}
