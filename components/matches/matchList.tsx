import Image from "next/image"
import { connection } from "next/server"
import { getArgentinaDate } from "@/lib/dates"
import { LEAGUES } from "@/lib/football/leagues"
import { getMatchesByDate, OPTIMIZE_LOGOS } from "@/lib/football/matches"
import type { Match } from "@/lib/football/types"
import { getMatchState } from "@/lib/football/status"
import { MatchTime } from "./matchTime"
import { Separator } from "@base-ui/react"

export async function MatchList({ offsetDays }: { offsetDays: number }) {
  // The date depends on "now", so it must be read at request time.
  await connection()
  const date = getArgentinaDate(offsetDays)

  let matches: Match[] | null = null
  try {
    matches = await getMatchesByDate(date)
  } catch (error) {
    console.error(error)
  }

  if (!matches) {
    // return <p className="text-center text-foreground font-bold ">No pudimos cargar los partidos. Prueba más tarde.</p>
    return <p className="text-center text-foreground font-bold ">¡Partido momentáneamente demorado!<br />
      Estamos teniendo un problema técnico al cargar la agenda. Ya estamos trabajando para solucionarlo y volver a la cancha en breve.</p>
  }

  const groups = LEAGUES.map((league) => ({
    ...league,
    matches: matches.filter((m) => m.league.id === league.id),
  })).filter((group) => group.matches.length > 0)

  if (groups.length === 0) {
    return <p className="text-center text-foreground font-bold ">No hay partidos de estas ligas para este día. Prueba otro día.</p>
  }

  return (
    <div className="flex w-full flex-col gap-6 ">
      {groups.map((group) => (
        <section key={group.id} className="flex flex-col gap-2 rounded-md border bg-background/55 p-2 shadow-xl backdrop-blur-sm sm:p-4">
          <h2 className="flex items-center gap-3 font-bold text-base sm:text-xl pt-2">
            <Image src={group.matches[0].league.logo} alt="" width={40} height={40} unoptimized={!OPTIMIZE_LOGOS} className="size-8 sm:size-10 object-contain" />
            {group.name}
          </h2>
          <Separator className="w-full h-px bg-gray-400 my-2" />
          <ul className="flex flex-col gap-3">
            {group.matches.map((match) => {
              const state = getMatchState(match.status, match.timestamp)
              // Live scores could be up to 1h old, so only final scores are shown.
              const hasScore = state === "finished" && match.goals.home !== null && match.goals.away !== null

              return (
                <li key={match.id} className="flex items-center gap-2 ">
                  <span className="flex w-16 shrink-0 justify-center flex-col items-center gap-1 font-medium whitespace-nowrap tabular-nums sm:w-24 text-sm sm:text-xl">
                    <MatchTime timestamp={match.timestamp} />
                    {state === "live" && (
                      <span className="inline-block min-w-14 animate-pulse rounded-full bg-red-600 px-1.5 text-[10px] font-bold text-white sm:min-w-16 sm:text-xs">EN VIVO</span>
                    )}
                    {state === "finished" && (
                      <span className=" inline-block min-w-14 rounded-full bg-zinc-700 px-1.5 text-[10px] font-bold text-center text-white sm:min-w-16 sm:text-xs">FINAL</span>
                    )}
                  </span>

                  <span className="flex min-w-0 flex-1 items-center justify-end gap-2 text-right sm:gap-3 text-sm wrap-break-word sm:text-xl">
                    <span className="min-w-0 hyphens-auto">{match.home.name}</span>
                    <Image src={match.home.logo} alt="" width={40} height={40} unoptimized={!OPTIMIZE_LOGOS} className="size-8 shrink-0 sm:size-10 object-contain" />
                  </span>
                  {hasScore ? (
                    <span className="shrink-0 font-bold whitespace-nowrap tabular-nums text-sm sm:text-lg">
                      {match.goals.home} - {match.goals.away}
                    </span>
                  ) : (
                    <span className="text-foreground text-sm sm:text-xl wrap-break-word">vs</span>
                  )}
                  <span className="flex min-w-0 flex-1 items-center gap-2 text-sm sm:gap-3 wrap-break-word sm:text-xl">
                    <Image src={match.away.logo} alt="" width={40} height={40} unoptimized={!OPTIMIZE_LOGOS} className="size-8 shrink-0 sm:size-10 object-contain" />
                    <span className="min-w-0 hyphens-auto">{match.away.name}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
