"use client"

import { useSyncExternalStore } from "react"

// IANA zone ids are ASCII ("Cordoba"); map the usual Spanish/Portuguese spellings.
const CITY_LABELS: Record<string, string> = {
  Cordoba: "Córdoba",
  Bogota: "Bogotá",
  Asuncion: "Asunción",
  Panama: "Panamá",
  "Sao Paulo": "São Paulo",
  "Mexico City": "Ciudad de México",
}

function cityFromTimeZone(timeZone: string) {
  const city = timeZone.split("/").pop()?.replaceAll("_", " ") ?? timeZone
  return CITY_LABELS[city] ?? city
}

const subscribe = () => () => {}
const getBrowserTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone
const getServerTimeZone = () => ""

export function DeviceTimeZone() {
  const timeZone = useSyncExternalStore(subscribe, getBrowserTimeZone, getServerTimeZone)
  if (!timeZone) return null

  return (
    <p
      className="max-w-[35%] shrink-0 text-right leading-tight text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm"
      title={`Los horarios se muestran en la zona de este dispositivo (${timeZone}).`}
    >
      Hora local · {cityFromTimeZone(timeZone)}
    </p>
  )
}
