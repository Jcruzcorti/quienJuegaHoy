import Image from "next/image"
import { connection } from "next/server"
import { getArgentinaDate } from "@/lib/dates"
import { getFixturesByDate } from "@/lib/football/api"
import { LEAGUES } from "@/lib/football/leagues"
import type { Match } from "@/lib/football/types"
import { MatchTime } from "./matchTime"

export async function MatchList({ offsetDays }: { offsetDays: number }) {
  // The date depends on "now", so it must be read at request time.
  await connection()
  const date = getArgentinaDate(offsetDays)

  let matches: Match[] | null = null
  try {
    matches = await getFixturesByDate(date)
  } catch (error) {
    console.error(error)
  }

  if (!matches) {
    return <p className="text-center text-foreground font-bold ">No pudimos cargar los partidos. Prueba más tarde.</p>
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
        <section key={group.id} className="flex flex-col gap-2 ">
          <h2 className="flex items-center gap-3 font-bold text-md sm:text-xl pb-3">
            <Image src={group.matches[0].league.logo} alt="" width={24} height={24} className="size-8 sm:size-10 object-contain" />
            {group.name}
          </h2>
          <ul className="flex flex-col gap-3">
            {group.matches.map((match) => (
              <li key={match.id} className="flex items-center gap-2 ">
                <span className="w-16 shrink-0 font-medium whitespace-nowrap sm:w-24 text-sm sm:text-xl">
                  <MatchTime timestamp={match.timestamp} />
                </span>
                <span className="flex min-w-0 flex-1 items-center justify-end gap-2 text-right sm:gap-3 text-sm wrap-break-word sm:text-xl">
                  <span className="min-w-0 hyphens-auto">{match.home.name}</span>
                  <Image src={match.home.logo} alt="" width={20} height={20} className="size-8 shrink-0 sm:size-10 object-contain" />
                </span>
                <span className="text-foreground text-sm wrap-break-word sm:text-xl">vs</span>
                <span className="flex min-w-0 flex-1 items-center gap-2 text-sm sm:gap-3 wrap-break-word sm:text-xl">
                  <Image src={match.away.logo} alt="" width={20} height={20} className="size-8 shrink-0 sm:size-10 object-contain" />
                  <span className="min-w-0 hyphens-auto">{match.away.name}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
