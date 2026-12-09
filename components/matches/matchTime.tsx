"use client"

import { useSyncExternalStore } from "react"
import { ARGENTINA_TZ } from "@/lib/dates"

const subscribe = () => () => {}
// Returned as a string so React can compare snapshots by value.
const getBrowserSettings = () =>
  `${navigator.language}|${Intl.DateTimeFormat().resolvedOptions().timeZone}`
const getServerSettings = () => `es-AR|${ARGENTINA_TZ}`

// Server HTML shows Argentina time; after hydration it switches to the user's timezone.
export function MatchTime({ timestamp }: { timestamp: number }) {
  const [locale, timeZone] = useSyncExternalStore(subscribe, getBrowserSettings, getServerSettings).split("|")
  // Spanish uses "17:00 hs"; other locales keep their own convention (e.g. "5:00 PM" in the US).
  const isSpanish = locale.startsWith("es")
  const time = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone,
    ...(isSpanish && { hourCycle: "h23" }),
  }).format(timestamp * 1000)

  return <time dateTime={new Date(timestamp * 1000).toISOString()}>{time}{isSpanish && " hs"}</time>
}
