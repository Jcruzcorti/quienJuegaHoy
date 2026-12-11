// API-Football `fixture.status.short` codes.
const LIVE = new Set(["1H", "HT", "2H", "ET", "BT", "P", "INT", "LIVE"])
const FINISHED = new Set(["FT", "AET", "PEN"])

// 90' + half-time + stoppage time.
const LIVE_WINDOW_MS = 135 * 60 * 1000

export type MatchState = "scheduled" | "live" | "finished"

// Data can be cached for up to 1h, so "live" is also inferred from the kickoff time.
export function getMatchState(status: string, timestamp: number, now = Date.now()): MatchState {
  if (FINISHED.has(status)) return "finished"

  const elapsed = now - timestamp * 1000
  const inLiveWindow = elapsed >= 0 && elapsed < LIVE_WINDOW_MS
  if (inLiveWindow && (LIVE.has(status) || status === "NS")) return "live"
  // A cached live status past the window is waiting for FT, not "scheduled".
  if (LIVE.has(status) && elapsed >= 0 && elapsed < AWAITING_LIVE_MS) return "live"

  return "scheduled"
}

// Used only to decide how fresh the cache must be.
const AWAITING_NS_MS = 120 * 60 * 1000 // typical match length and is this: 120 minutes
const AWAITING_LIVE_MS = 180 * 60 * 1000 // extra time + penalties; caps a stuck API status and is this: 180 minutes

// True while a started match has no final result yet, so the cache should refresh sooner.
export function isAwaitingResult(status: string, timestamp: number, now = Date.now()): boolean {
  const elapsed = now - timestamp * 1000 
  if (elapsed < 0) return false
  if (LIVE.has(status)) return elapsed < AWAITING_LIVE_MS
  return status === "NS" && elapsed < AWAITING_NS_MS
}
