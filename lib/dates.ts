export const ARGENTINA_TZ = "America/Argentina/Buenos_Aires"

// YYYY-MM-DD of an instant, in Argentina time.
export function toArgentinaDate(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ARGENTINA_TZ }).format(date)
}

// Adds days to a YYYY-MM-DD date.
export function addDays(date: string, days: number): string {
  const result = new Date(`${date}T00:00:00Z`)
  result.setUTCDate(result.getUTCDate() + days)
  return result.toISOString().slice(0, 10)
}

// "Today" is defined in Argentina time; returns YYYY-MM-DD.
export function getArgentinaDate(offsetDays = 0): string {
  return toArgentinaDate(new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000))
}
