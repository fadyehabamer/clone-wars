/* Club records in competitive matches, as listed on Wikipedia on 25 December 2026. */

export interface RecordRow {
  name: string
  years: string
  value: number
}

export const topScorers: RecordRow[] = [
  { name: 'Cristiano Ronaldo', years: '2009–2018', value: 450 },
  { name: 'Karim Benzema', years: '2009–2023', value: 354 },
  { name: 'Raúl', years: '1994–2010', value: 323 },
  { name: 'Alfredo Di Stéfano', years: '1953–1964', value: 308 },
  { name: 'Santillana', years: '1971–1988', value: 290 },
  { name: 'Ferenc Puskás', years: '1958–1966', value: 242 },
  { name: 'Hugo Sánchez', years: '1985–1992', value: 208 },
  { name: 'Paco Gento', years: '1953–1971', value: 183 },
  { name: 'Pirri', years: '1964–1980', value: 171 },
  { name: 'Emilio Butragueño', years: '1983–1995', value: 170 },
]

export const mostAppearances: RecordRow[] = [
  { name: 'Raúl', years: '1994–2010', value: 741 },
  { name: 'Iker Casillas', years: '1999–2015', value: 725 },
  { name: 'Manolo Sanchís', years: '1983–2001', value: 710 },
  { name: 'Sergio Ramos', years: '2005–2021', value: 671 },
  { name: 'Karim Benzema', years: '2009–2023', value: 648 },
  { name: 'Santillana', years: '1971–1988', value: 645 },
  { name: 'Fernando Hierro', years: '1989–2003', value: 602 },
  { name: 'Paco Gento', years: '1953–1971', value: 600 },
  { name: 'Luka Modrić', years: '2012–2025', value: 597 },
  { name: 'José Antonio Camacho', years: '1973–1989', value: 577 },
]

/** Ballons d'Or won while at the club, in order of the first win. */
export const goldenBalls: Array<{ name: string; years: number[] }> = [
  { name: 'Alfredo Di Stéfano', years: [1957, 1959] },
  { name: 'Raymond Kopa', years: [1958] },
  { name: 'Luís Figo', years: [2000] },
  { name: 'Ronaldo', years: [2002] },
  { name: 'Fabio Cannavaro', years: [2006] },
  { name: 'Cristiano Ronaldo', years: [2013, 2014, 2016, 2017] },
  { name: 'Luka Modrić', years: [2018] },
  { name: 'Karim Benzema', years: [2022] },
]

/* El Clásico: competitive matches against Barcelona. */

export const clasicoAsOf = '2026-10-25'

export interface Rivalry {
  competition: string
  played: number
  wins: number
  draws: number
  losses: number
}

export const clasico: Rivalry[] = [
  { competition: 'LaLiga', played: 193, wins: 81, draws: 35, losses: 77 },
  { competition: 'Copa del Rey', played: 38, wins: 13, draws: 8, losses: 17 },
  { competition: 'Supercopa de España', played: 19, wins: 10, draws: 2, losses: 7 },
  { competition: 'Champions League', played: 8, wins: 3, draws: 3, losses: 2 },
  { competition: 'Copa de la Liga', played: 6, wins: 0, draws: 4, losses: 2 },
  { competition: 'Copa de la Coronación', played: 1, wins: 0, draws: 0, losses: 1 },
]

export const clasicoTotal = clasico.reduce(
  (sum, row) => ({
    played: sum.played + row.played,
    wins: sum.wins + row.wins,
    draws: sum.draws + row.draws,
    losses: sum.losses + row.losses,
  }),
  { played: 0, wins: 0, draws: 0, losses: 0 },
)

export const clasicoGoals = { scored: 446, conceded: 442 }

/* The Bernabéu, from the stadium's Wikipedia article. */

export const ground = {
  address: 'Av. de Concha Espina, 1, 28036 Madrid',
  metroLine: 10,
  metroStation: 'Santiago Bernabéu',
  buses: [14, 27, 40, 43, 120, 147, 150],
  capacity: 83186,
  opened: '1947-12-14',
  pitch: '105 × 68 m',
  recordCrowd: 129690,
  recordDate: '1956-04-19',
  recordOpponent: 'AC Milan',
}
