import "server-only"
import { cacheLife } from "next/cache"
import { ARGENTINA_TZ } from "@/lib/dates"
import { LEAGUE_IDS } from "./leagues"
import type { ApiFixturesResponse, Match } from "./types"

const BASE_URL = "https://v3.football.api-sports.io"

// One request per date returns every league; we keep only ours so the cache stays small.
export async function getFixturesByDate(date: string): Promise<Match[]> {
  "use cache"
  cacheLife("hours")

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

  return data.response
    .filter((f) => LEAGUE_IDS.has(f.league.id))
    .map((f) => ({
      id: f.fixture.id,
      timestamp: f.fixture.timestamp,
      status: f.fixture.status.short,
      league: { id: f.league.id, name: f.league.name, logo: f.league.logo },
      home: { name: f.teams.home.name, logo: f.teams.home.logo },
      away: { name: f.teams.away.name, logo: f.teams.away.logo },
    }))
    .sort((a, b) => a.timestamp - b.timestamp)
}
