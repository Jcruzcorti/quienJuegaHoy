import "server-only"
import { cacheLife } from "next/cache"
import { ARGENTINA_TZ } from "@/lib/dates"
import { LEAGUE_IDS } from "./leagues"
import { isAwaitingResult } from "./status"
import type { ApiFixture, ApiFixturesResponse, Match } from "./types"

const BASE_URL = "https://v3.football.api-sports.io"

function toMatches(fixtures: ApiFixture[]): Match[] {
  return fixtures
    .filter((fixture) => LEAGUE_IDS.has(fixture.league.id))
    .map((fixture) => ({
      id: fixture.fixture.id,
      timestamp: fixture.fixture.timestamp,
      status: fixture.fixture.status.short,
      league: { id: fixture.league.id, name: fixture.league.name, logo: fixture.league.logo },
      home: { name: fixture.teams.home.name, logo: fixture.teams.home.logo },
      away: { name: fixture.teams.away.name, logo: fixture.teams.away.logo },
      goals: { home: fixture.goals.home, away: fixture.goals.away },
    }))
    .sort((a, b) => a.timestamp - b.timestamp)
}

// One request per date returns every league; we keep only ours so the cache stays small.
export async function getFixturesByDate(date: string): Promise<Match[]> {
  // Remote cache is shared across Vercel instances; in-memory cache is not.
  "use cache: remote"

  const apiKey = process.env.API_KEY_FOOTBALL
  if (!apiKey) throw new Error("Missing API_KEY_FOOTBALL")

  const url = `${BASE_URL}/fixtures?date=${date}&timezone=${encodeURIComponent(ARGENTINA_TZ)}`
  const res = await fetch(url, { headers: { "x-apisports-key": apiKey } })
  if (!res.ok) throw new Error(`API-Football ${res.status}`)

  const data: ApiFixturesResponse = await res.json()
  // Quota or auth errors come back as 200 with a non-empty `errors`; throwing avoids caching them.
  if (Object.keys(data.errors).length > 0) {
    throw new Error(`API-Football: ${JSON.stringify(data.errors)}`)
  }

  const matches = toMatches(data.response)

  // Only one cacheLife call may run: if several do, Next.js keeps the shortest.
  if (matches.some((match) => isAwaitingResult(match.status, match.timestamp))) {
    // Refresh every 20 min while a result is pending (max 3 requests/hour).
    // Short expire: after 25 min the next visitor waits for fresh data instead of a stale copy.
    cacheLife({ stale: 300, revalidate: 20 * 60, expire: 25 * 60 })
  } else {
    cacheLife("hours")
  }

  return matches
}
