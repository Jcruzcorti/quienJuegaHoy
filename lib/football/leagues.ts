// API-Football league IDs. Order here is the order leagues are shown in.
export const LEAGUES = [
  // Top 5
  { id: 39, name: "Premier League" },
  { id: 140, name: "LaLiga" },
  { id: 135, name: "Serie A" },
  { id: 78, name: "Bundesliga" },
  { id: 61, name: "Ligue 1" },
  // Copas europeas
  { id: 2, name: "Champions League" },
  { id: 3, name: "Europa League" },
  { id: 848, name: "Conference League" },
  // Selecciones
  { id: 1, name: "Mundial" },
  { id: 4, name: "Eurocopa" },
  { id: 9, name: "Copa América" },
  { id: 34, name: "Eliminatorias Sudamericanas" },
  { id: 32, name: "Eliminatorias Europeas" },
  // Conmebol
  { id: 13, name: "Copa Libertadores" },
  { id: 11, name: "Copa Sudamericana" },
  // Argentina
  { id: 128, name: "Liga Profesional" },
  { id: 130, name: "Copa Argentina" },
  // Brasil
  { id: 71, name: "Brasileirão Serie A" },
  { id: 73, name: "Copa do Brasil" },

  // Copas
  { id: 45, name: "FA Cup" },
  { id: 528, name: "Community Shield" },
  { id: 46, name: "EFL Trophy" },
  { id: 48, name: "Carabao Cup" },
  { id: 137, name: "Coppa Italia" },
  { id: 143, name: "Copa del Rey" },
  // { id: , name: "" },
] as const;

export const LEAGUE_IDS: ReadonlySet<number> = new Set(LEAGUES.map((l) => l.id));

export type LeagueId = (typeof LEAGUES)[number]["id"];

// football-data.org competition code -> API-Football league ID.
// Only the leagues above that its free plan covers.
export const FOOTBALL_DATA_LEAGUE_IDS: Readonly<Record<string, LeagueId>> = {
  PL: 39,
  PD: 140,
  SA: 135,
  BL1: 78,
  FL1: 61,
  CL: 2,
  WC: 1,
  EC: 4,
  BSA: 71,
};

const footballDataIds = new Set(Object.values(FOOTBALL_DATA_LEAGUE_IDS));
export const FOOTBALL_DATA_LEAGUES = LEAGUES.filter((l) => footballDataIds.has(l.id));
