import "server-only"
import { cacheLife } from "next/cache"
import { addDays, toArgentinaDate } from "@/lib/dates"
import { FOOTBALL_DATA_LEAGUE_IDS, LEAGUES } from "./leagues"
import { isAwaitingResult } from "./status"
import type { FootballDataMatch, FootballDataResponse, FootballDataScore, Match } from "./types"

const BASE_URL = "https://api.football-data.org/v4"

// football-data.org status -> API-Football code, so the rest of the app handles a single format.
const STATUS_CODES: Record<string, string> = {
  SCHEDULED: "NS",
  TIMED: "NS",
  IN_PLAY: "LIVE",
  PAUSED: "HT",
  EXTRA_TIME: "ET",
  PENALTY_SHOOTOUT: "P",
  FINISHED: "FT",
  SUSPENDED: "SUSP",
  POSTPONED: "PST",
  CANCELLED: "CANC",
  AWARDED: "AWD",
}

// `fullTime` may include the shootout; API-Football goals never do.
function toGoals({ duration, fullTime, regularTime, extraTime }: FootballDataScore): Match["goals"] {
  if (duration !== "PENALTY_SHOOTOUT" || !regularTime) return fullTime

  return {
    home: (regularTime.home ?? 0) + (extraTime?.home ?? 0),
    away: (regularTime.away ?? 0) + (extraTime?.away ?? 0),
  }
}

// Returns null for leagues we don't show and for ties whose teams are not known yet.
function toMatch({ id, utcDate, status, competition, homeTeam, awayTeam, score }: FootballDataMatch): Match | null {
  const league = LEAGUES.find((l) => l.id === FOOTBALL_DATA_LEAGUE_IDS[competition.code])
  const homeName = homeTeam.shortName ?? homeTeam.name
  const awayName = awayTeam.shortName ?? awayTeam.name
  if (!league || !homeName || !awayName) return null

  return {
    id,
    timestamp: Date.parse(utcDate) / 1000,
    status: STATUS_CODES[status] ?? status,
    league: { id: league.id, name: league.name, logo: competition.emblem },
    home: { name: homeName, logo: homeTeam.crest ?? competition.emblem },
    away: { name: awayName, logo: awayTeam.crest ?? competition.emblem },
    goals: toGoals(score),
  }
}

// Same `Match` output as API-Football, with fewer leagues.
export async function getFootballDataMatches(date: string): Promise<Match[]> {
  "use cache: remote"

  const apiKey = process.env.API_KEY_FOOTBALL_2
  if (!apiKey) throw new Error("Missing API_KEY_FOOTBALL_2")

  // The API filters by UTC day and `dateTo` is exclusive. An Argentine day spans two UTC days.
  const params = new URLSearchParams({
    dateFrom: date,
    dateTo: addDays(date, 2),
    competitions: Object.keys(FOOTBALL_DATA_LEAGUE_IDS).join(","),
  })
  const res = await fetch(`${BASE_URL}/matches?${params}`, { headers: { "X-Auth-Token": apiKey } })
  if (!res.ok) throw new Error(`football-data.org ${res.status}`)

  const data: FootballDataResponse = await res.json()
  const matches = data.matches
    .filter((match) => toArgentinaDate(new Date(match.utcDate)) === date)
    .map(toMatch)
    .filter((match) => match !== null)
    .sort((a, b) => a.timestamp - b.timestamp)

  // The free plan has a per-minute limit (10), so a pending result can refresh every 5 min.
  if (matches.some((match) => isAwaitingResult(match.status, match.timestamp))) {
    cacheLife({ stale: 300, revalidate: 5 * 60, expire: 25 * 60 })
  } else {
    cacheLife("hours")
  }

  return matches
}
