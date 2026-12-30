import "server-only"
import { getFixturesByDate } from "./api"
import { getFootballDataMatches } from "./footballData"
import { FOOTBALL_DATA_LEAGUES, LEAGUES } from "./leagues"

// API_KEY_1=true -> API-Football (API_KEY_FOOTBALL). Otherwise -> football-data.org (API_KEY_FOOTBALL_2).
const useApiFootball = process.env.API_KEY_1 === "true"

export const getMatchesByDate = useApiFootball ? getFixturesByDate : getFootballDataMatches
export const AVAILABLE_LEAGUES = useApiFootball ? LEAGUES : FOOTBALL_DATA_LEAGUES
// football-data.org serves logos slowly (~1s each), so Next.js caches them. API-Football has its own CDN.
export const OPTIMIZE_LOGOS = !useApiFootball
