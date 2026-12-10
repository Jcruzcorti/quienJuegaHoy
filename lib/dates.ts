export const ARGENTINA_TZ = "America/Argentina/Buenos_Aires"

// "Today" is defined in Argentina time; returns YYYY-MM-DD.
export function getArgentinaDate(offsetDays = 0): string {
  const date = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000)
  return new Intl.DateTimeFormat("en-CA", { timeZone: ARGENTINA_TZ }).format(date)
}
