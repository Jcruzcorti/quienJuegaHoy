"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

// Browsers expose the timezone, not the city (Barcelona reports "Europe/Madrid"),
// so we show the zone's localized name, e.g. "Hora de Europa central".
const getBrowserZoneName = () => {
  const name = new Intl.DateTimeFormat(navigator.language, { timeZoneName: "longGeneric" })
    .formatToParts(new Date())
    .find((part) => part.type === "timeZoneName")?.value
  const zone = name ?? Intl.DateTimeFormat().resolvedOptions().timeZone
  return zone.charAt(0).toUpperCase() + zone.slice(1)
}
const getServerZoneName = () => ""

export function DeviceTimeZone() {
  const zoneName = useSyncExternalStore(subscribe, getBrowserZoneName, getServerZoneName)
  if (!zoneName) return null

  return (
    <p
      className="max-w-[35%] shrink-0 text-right leading-tight text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm"
      title="Los horarios se muestran en la zona horaria de este dispositivo."
    >
      {zoneName}
    </p>
  )
}
