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

// Subset of the football-data.org /matches response we actually use.
type FootballDataTeam = { name: string | null; shortName: string | null; crest: string | null }
type FootballDataGoals = { home: number | null; away: number | null }

export type FootballDataScore = {
  duration: string
  fullTime: FootballDataGoals
  // Only present when the match went beyond 90 minutes.
  regularTime?: FootballDataGoals
  extraTime?: FootballDataGoals
}

export type FootballDataMatch = {
  id: number
  utcDate: string
  status: string
  competition: { code: string; emblem: string }
  homeTeam: FootballDataTeam
  awayTeam: FootballDataTeam
  score: FootballDataScore
}

export type FootballDataResponse = { matches: FootballDataMatch[] }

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
