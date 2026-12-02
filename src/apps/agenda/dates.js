/*
 * Date helpers for the calendar. Weeks start on Sunday, as in Brazilian
 * calendars and in Windows Calendar.
 */

export function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function addMonths(date, offset) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1)
}

export function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

export function isSameMonth(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

/** The 42 days (six weeks) shown for a month: from the Sunday on or before the 1st */
export function monthGridDays(month) {
  const first = startOfMonth(month)
  const start = new Date(first.getFullYear(), first.getMonth(), 1 - first.getDay())
  return Array.from({ length: 42 }, (_, index) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + index))
}

// "novembro de 2006"
export function monthTitle(date) {
  return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
}

// "13/03/2026"
export function shortDate(date) {
  return date.toLocaleDateString('pt-BR')
}

/** "domingo", "segunda-feira"... and their short forms, starting on Sunday */
export const WEEKDAY_NAMES = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado']
export const WEEKDAY_SHORT_NAMES = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
export const WEEKDAY_LETTERS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
