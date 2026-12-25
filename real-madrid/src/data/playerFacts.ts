/* League appearances and goals for Real Madrid, and senior caps, as listed on Wikipedia.
   Each record carries the date it was last updated there. Read on 25 December 2026. */

export interface PlayerFacts {
  born: string
  birthplace: string
  /** Metres. */
  height: number
  /** Year of joining the first team. */
  since: number
  /** Previous club, or null when promoted from the academy. */
  from: string | null
  leagueMatches: number
  leagueGoals: number
  leagueAsOf: string
  caps?: number
  capGoals?: number
}

export const playerFacts: Record<string, PlayerFacts> = {
  'thibaut-courtois': { born: '1992-05-11', birthplace: 'Bree', height: 2.01, since: 2018, from: 'Chelsea', leagueMatches: 249, leagueGoals: 0, leagueAsOf: '2026-12-20', caps: 115, capGoals: 0 },
  'federico-valverde': { born: '1998-07-22', birthplace: 'Montevideo', height: 1.82, since: 2017, from: 'Peñarol', leagueMatches: 261, leagueGoals: 26, leagueAsOf: '2026-12-20', caps: 78, capGoals: 10 },
  'vinicius-junior': { born: '2000-07-12', birthplace: 'São Gonçalo', height: 1.76, since: 2018, from: 'Flamengo', leagueMatches: 256, leagueGoals: 80, leagueAsOf: '2026-12-20', caps: 59, capGoals: 19 },
  'eder-militao': { born: '1998-01-18', birthplace: 'Sertãozinho', height: 1.86, since: 2019, from: 'Porto', leagueMatches: 136, leagueGoals: 10, leagueAsOf: '2026-12-02', caps: 38, capGoals: 2 },
  'eduardo-camavinga': { born: '2002-11-10', birthplace: 'Cabinda', height: 1.85, since: 2021, from: 'Rennes', leagueMatches: 158, leagueGoals: 5, leagueAsOf: '2026-12-20', caps: 35, capGoals: 2 },
  'jude-bellingham': { born: '2003-06-29', birthplace: 'Stourbridge', height: 1.86, since: 2023, from: 'Borussia Dortmund', leagueMatches: 104, leagueGoals: 40, leagueAsOf: '2026-12-20', caps: 62, capGoals: 14 },
  'dean-huijsen': { born: '2005-04-14', birthplace: 'Amsterdam', height: 1.96, since: 2025, from: 'Bournemouth', leagueMatches: 43, leagueGoals: 3, leagueAsOf: '2026-12-13', caps: 10, capGoals: 0 },
  'raul-asencio': { born: '2003-02-13', birthplace: 'Las Palmas', height: 1.84, since: 2024, from: null, leagueMatches: 46, leagueGoals: 2, leagueAsOf: '2026-05-24' },
  'kylian-mbappe': { born: '1998-12-20', birthplace: 'Paris', height: 1.78, since: 2024, from: 'Paris Saint-Germain', leagueMatches: 83, leagueGoals: 73, leagueAsOf: '2026-12-20', caps: 108, capGoals: 67 },
  'andriy-lunin': { born: '1999-02-11', birthplace: 'Berestyn', height: 1.91, since: 2018, from: 'Zorya Luhansk', leagueMatches: 44, leagueGoals: 0, leagueAsOf: '2026-10-25', caps: 16, capGoals: 0 },
  'trent-alexander-arnold': { born: '1998-10-07', birthplace: 'Liverpool', height: 1.8, since: 2025, from: 'Liverpool', leagueMatches: 30, leagueGoals: 0, leagueAsOf: '2026-12-20', caps: 37, capGoals: 4 },
  'ibrahima-konate': { born: '1999-05-25', birthplace: 'Paris', height: 1.94, since: 2026, from: 'Liverpool', leagueMatches: 13, leagueGoals: 0, leagueAsOf: '2026-12-20', caps: 31, capGoals: 0 },
  'rodrygo': { born: '2001-01-09', birthplace: 'Osasco', height: 1.74, since: 2019, from: 'Santos', leagueMatches: 191, leagueGoals: 33, leagueAsOf: '2026-03-03', caps: 37, capGoals: 9 },
  'aurelien-tchouameni': { born: '2000-01-27', birthplace: 'Rouen', height: 1.87, since: 2022, from: 'Monaco', leagueMatches: 137, leagueGoals: 4, leagueAsOf: '2026-12-20', caps: 50, capGoals: 3 },
  'arda-guler': { born: '2005-02-25', birthplace: 'Altındağ', height: 1.75, since: 2023, from: 'Fenerbahçe', leagueMatches: 89, leagueGoals: 18, leagueAsOf: '2026-12-20' },
  'endrick': { born: '2006-07-21', birthplace: 'Taguatinga', height: 1.73, since: 2024, from: 'Palmeiras', leagueMatches: 30, leagueGoals: 1, leagueAsOf: '2026-12-20', caps: 26, capGoals: 5 },
  'antonio-rudiger': { born: '1993-03-03', birthplace: 'Berlin', height: 1.9, since: 2022, from: 'Chelsea', leagueMatches: 121, leagueGoals: 5, leagueAsOf: '2026-12-20', caps: 86, capGoals: 3 },
  'bernardo-silva': { born: '1994-08-10', birthplace: 'Lisbon', height: 1.73, since: 2026, from: 'Manchester City', leagueMatches: 15, leagueGoals: 1, leagueAsOf: '2026-12-20', caps: 116, capGoals: 15 },
  'denzel-dumfries': { born: '1996-04-18', birthplace: 'Rotterdam', height: 1.88, since: 2026, from: 'Inter Milan', leagueMatches: 11, leagueGoals: 0, leagueAsOf: '2026-12-20', caps: 82, capGoals: 11 },
  'ferland-mendy': { born: '1995-06-08', birthplace: 'Meulan-en-Yvelines', height: 1.8, since: 2019, from: 'Lyon', leagueMatches: 134, leagueGoals: 4, leagueAsOf: '2026-12-13', caps: 10, capGoals: 0 },
  'brahim-diaz': { born: '1999-08-03', birthplace: 'Málaga', height: 1.7, since: 2019, from: 'Manchester City', leagueMatches: 115, leagueGoals: 14, leagueAsOf: '2026-12-13', caps: 36, capGoals: 15 },
  'marc-cucurella': { born: '1998-07-22', birthplace: 'Alella', height: 1.73, since: 2026, from: 'Chelsea', leagueMatches: 17, leagueGoals: 0, leagueAsOf: '2026-12-20', caps: 37, capGoals: 1 },
  'alvaro-carreras': { born: '2003-03-23', birthplace: 'Ferrol', height: 1.86, since: 2025, from: 'Benfica', leagueMatches: 36, leagueGoals: 3, leagueAsOf: '2026-12-13' },
  'carlos-espi': { born: '2005-07-24', birthplace: 'Tavernes de la Valldigna', height: 1.94, since: 2026, from: 'Levante', leagueMatches: 12, leagueGoals: 4, leagueAsOf: '2026-12-13' },
  'yan-diomande': { born: '2006-11-14', birthplace: 'Abidjan', height: 1.82, since: 2026, from: 'RB Leipzig', leagueMatches: 17, leagueGoals: 3, leagueAsOf: '2026-12-20', caps: 19, capGoals: 3 },
  'thiago-pitarch': { born: '2007-08-03', birthplace: 'Fuenlabrada', height: 1.75, since: 2026, from: null, leagueMatches: 12, leagueGoals: 0, leagueAsOf: '2026-12-13' },
}
