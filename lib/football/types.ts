// Subset of the API-Football /fixtures response we actually use.
export type ApiFixture = {
  fixture: {
    id: number
    timestamp: number
    status: { short: string }
  }
  league: {
    id: number
    name: string
    country: string
    logo: string
  }
  teams: {
    home: { name: string; logo: string }
    away: { name: string; logo: string }
  }
  goals: { home: number | null; away: number | null }
}

export type ApiFixturesResponse = {
  errors: unknown[] | Record<string, string>
  response: ApiFixture[]
}

// Slim shape stored in the cache and passed to components.
export type Match = {
  id: number
  timestamp: number
  status: string
  league: { id: number; name: string; logo: string }
  home: { name: string; logo: string }
  away: { name: string; logo: string }
  goals: { home: number | null; away: number | null }
}
