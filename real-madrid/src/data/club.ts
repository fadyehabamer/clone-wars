import basketWideSmall from '../assets/photos/basket-wide-640.webp'
import basketWide from '../assets/photos/basket-wide.webp'
import basket from '../assets/photos/basket.webp'
import bowlSmall from '../assets/photos/bowl-880.webp'
import bowl from '../assets/photos/bowl.webp'
import ringSmall from '../assets/photos/ring-640.webp'
import ring from '../assets/photos/ring.webp'
import roof from '../assets/photos/roof.webp'
import scoreboard from '../assets/photos/scoreboard.webp'
import stands from '../assets/photos/stands.webp'
import tifoSmall from '../assets/photos/tifo-880.webp'
import tifo from '../assets/photos/tifo.webp'
import type { Text } from '../i18n/lang'

export const photos = { basket, basketWide, bowl, ring, roof, scoreboard, stands, tifo }

/** The three large photos also come in a smaller size, so phones download less. */
export const photoSets = {
  tifo: `${tifoSmall} 880w, ${tifo} 1760w`,
  bowl: `${bowlSmall} 880w, ${bowl} 1760w`,
  ring: `${ringSmall} 640w, ${ring} 1280w`,
  basketWide: `${basketWideSmall} 640w, ${basketWide} 1280w`,
}

export const CLUB = 'Real Madrid'
export const HOME_GROUND = 'Santiago Bernabéu'

export type Competition = 'LaLiga' | 'Champions League' | 'Copa del Rey'

export const competitions: Competition[] = ['LaLiga', 'Champions League', 'Copa del Rey']

export interface Fixture {
  id: string
  /** ISO date-time in Madrid local time. When timeConfirmed is false only the date is reliable. */
  kickoff: string
  timeConfirmed: boolean
  competition: Competition
  round: Text
  opponent: string
  home: boolean
  venue: string
}

/* Season data as listed on 25 December 2026. Dates without a confirmed slot may move. */
export const fixtures: Fixture[] = [
  {
    id: 'getafe-h',
    kickoff: '2027-01-03T16:15:00+01:00',
    timeConfirmed: true,
    competition: 'LaLiga',
    round: { en: 'matchday 19', es: 'jornada 19' },
    opponent: 'Getafe',
    home: true,
    venue: HOME_GROUND,
  },
  {
    id: 'europa-a',
    kickoff: '2027-01-06T12:00:00+01:00',
    timeConfirmed: false,
    competition: 'Copa del Rey',
    round: { en: 'round of 16', es: 'octavos de final' },
    opponent: 'CE Europa',
    home: false,
    venue: 'Nou Sardenya',
  },
  {
    id: 'levante-h',
    kickoff: '2027-01-09T21:00:00+01:00',
    timeConfirmed: true,
    competition: 'LaLiga',
    round: { en: 'matchday 20', es: 'jornada 20' },
    opponent: 'Levante',
    home: true,
    venue: HOME_GROUND,
  },
  {
    id: 'malaga-a',
    kickoff: '2027-01-16T12:00:00+01:00',
    timeConfirmed: false,
    competition: 'LaLiga',
    round: { en: 'matchday 21', es: 'jornada 21' },
    opponent: 'Málaga',
    home: false,
    venue: 'La Rosaleda',
  },
  {
    id: 'lask-h',
    kickoff: '2027-01-19T21:00:00+01:00',
    timeConfirmed: true,
    competition: 'Champions League',
    round: { en: 'league phase, match 7', es: 'fase liga, jornada 7' },
    opponent: 'LASK',
    home: true,
    venue: HOME_GROUND,
  },
  {
    id: 'betis-h',
    kickoff: '2027-01-23T12:00:00+01:00',
    timeConfirmed: false,
    competition: 'LaLiga',
    round: { en: 'matchday 22', es: 'jornada 22' },
    opponent: 'Real Betis',
    home: true,
    venue: HOME_GROUND,
  },
]

export interface Result {
  id: string
  date: string
  competition: Competition
  round: Text
  opponent: string
  home: boolean
  goalsFor: number
  goalsAgainst: number
}

export const results: Result[] = [
  {
    id: 'deportivo-h',
    date: '2026-12-20',
    competition: 'LaLiga',
    round: { en: 'matchday 18', es: 'jornada 18' },
    opponent: 'Deportivo',
    home: true,
    goalsFor: 3,
    goalsAgainst: 0,
  },
  {
    id: 'avila-a',
    date: '2026-12-17',
    competition: 'Copa del Rey',
    round: { en: 'round of 32', es: 'dieciseisavos de final' },
    opponent: 'Real Ávila',
    home: false,
    goalsFor: 3,
    goalsAgainst: 1,
  },
  {
    id: 'osasuna-h',
    date: '2026-12-13',
    competition: 'LaLiga',
    round: { en: 'matchday 17', es: 'jornada 17' },
    opponent: 'Osasuna',
    home: true,
    goalsFor: 5,
    goalsAgainst: 0,
  },
  {
    id: 'arsenal-h',
    date: '2026-12-09',
    competition: 'Champions League',
    round: { en: 'league phase, match 6', es: 'fase liga, jornada 6' },
    opponent: 'Arsenal',
    home: true,
    goalsFor: 4,
    goalsAgainst: 2,
  },
  {
    id: 'athletic-h',
    date: '2026-12-06',
    competition: 'LaLiga',
    round: { en: 'matchday 16', es: 'jornada 16' },
    opponent: 'Athletic Club',
    home: true,
    goalsFor: 1,
    goalsAgainst: 1,
  },
  {
    id: 'sociedad-h',
    date: '2026-12-02',
    competition: 'LaLiga',
    round: { en: 'matchday 15', es: 'jornada 15' },
    opponent: 'Real Sociedad',
    home: true,
    goalsFor: 4,
    goalsAgainst: 0,
  },
]

export interface TableRow {
  position: number
  team: string
  played: number
  goalDifference: number
  points: number
}

export const laLigaTable: TableRow[] = [
  { position: 1, team: 'Barcelona', played: 18, goalDifference: 53, points: 51 },
  { position: 2, team: CLUB, played: 18, goalDifference: 33, points: 43 },
  { position: 3, team: 'Atlético Madrid', played: 18, goalDifference: 17, points: 38 },
  { position: 4, team: 'Real Betis', played: 17, goalDifference: 4, points: 31 },
  { position: 5, team: 'Sevilla', played: 17, goalDifference: 9, points: 29 },
  { position: 6, team: 'Athletic Club', played: 17, goalDifference: 10, points: 27 },
]

export interface Story {
  id: string
  section: Text
  date: string
  title: Text
  summary?: Text
  image: string
  /** Optional smaller and larger versions of `image`. */
  srcSet?: string
  alt: Text
}

export const leadStory: Story = {
  id: 'deportivo-report',
  section: { en: 'First team', es: 'Primer equipo' },
  date: '2026-12-20',
  title: {
    en: 'Three goals and a clean sheet to close out 2026 at the Bernabéu',
    es: 'Tres goles y la portería a cero para cerrar 2026 en el Bernabéu',
  },
  summary: {
    en: 'Madrid beat Deportivo 3–0 in the last match of the year. They go into the break second in LaLiga, eight points behind Barcelona, and are back at home against Getafe on 3 January.',
    es: 'El Madrid ganó 3–0 al Deportivo en el último partido del año. Llega al parón segundo en LaLiga, a ocho puntos del Barcelona, y vuelve a jugar en casa contra el Getafe el 3 de enero.',
  },
  image: photos.ring,
  srcSet: photoSets.ring,
  alt: {
    en: 'The upper tiers and wraparound scoreboard of the Santiago Bernabéu under its closed roof',
    es: 'Las gradas altas y el videomarcador de 360 grados del Santiago Bernabéu bajo la cubierta cerrada',
  },
}

export const stories: Story[] = [
  {
    id: 'ucl-six',
    section: { en: 'Champions League', es: 'Champions League' },
    date: '2026-12-09',
    title: {
      en: 'Six wins from six after a 4–2 night against Arsenal',
      es: 'Seis victorias en seis partidos tras el 4–2 al Arsenal',
    },
    image: photos.scoreboard,
    alt: { en: 'The scoreboard ring inside the Bernabéu', es: 'El anillo del videomarcador en el interior del Bernabéu' },
  },
  {
    id: 'copa-draw',
    section: { en: 'Copa del Rey', es: 'Copa del Rey' },
    date: '2026-12-17',
    title: {
      en: 'Through to the round of 16, where CE Europa are waiting',
      es: 'A octavos de final, donde espera el CE Europa',
    },
    image: photos.stands,
    alt: { en: 'Empty blue stands at the Bernabéu', es: 'Gradas azules vacías en el Bernabéu' },
  },
  {
    id: 'basket-january',
    section: { en: 'Basketball', es: 'Baloncesto' },
    date: '2026-12-22',
    title: {
      en: 'Euroleague resumes in January. Home tickets are on sale now',
      es: 'La Euroliga vuelve en enero. Las entradas en casa ya están a la venta',
    },
    image: photos.basket,
    alt: {
      en: 'Real Madrid basketball players in white huddle on court',
      es: 'Jugadores de baloncesto del Real Madrid, de blanco, reunidos en corro sobre la pista',
    },
  },
  {
    id: 'lask-tickets',
    section: { en: 'Tickets', es: 'Entradas' },
    date: '2026-12-23',
    title: {
      en: 'Members can book seats for the LASK match from 4 January',
      es: 'Los socios podrán reservar asiento para el partido contra el LASK desde el 4 de enero',
    },
    image: photos.roof,
    alt: {
      en: 'Steel roof trusses above the Bernabéu pitch',
      es: 'Las cerchas de acero de la cubierta sobre el césped del Bernabéu',
    },
  },
]

export interface Team {
  id: string
  href: string
  name: Text
  detail: Text
  action: Text
}

export const teams: Team[] = [
  {
    id: 'first',
    href: '#squad',
    name: { en: 'First team', es: 'Primer equipo' },
    detail: {
      en: '2nd in LaLiga, 1st in the Champions League',
      es: '2.º en LaLiga, 1.º en la Champions League',
    },
    action: { en: 'Squad and staff', es: 'Plantilla y cuerpo técnico' },
  },
  {
    id: 'women',
    href: '#women',
    name: { en: 'Women', es: 'Femenino' },
    detail: {
      en: 'Liga F, home games at the Alfredo Di Stéfano',
      es: 'Liga F, partidos en casa en el Alfredo Di Stéfano',
    },
    action: { en: 'Squad and fixtures', es: 'Plantilla y calendario' },
  },
  {
    id: 'basketball',
    href: '#basketball',
    name: { en: 'Basketball', es: 'Baloncesto' },
    detail: { en: 'Liga Endesa and Euroleague', es: 'Liga Endesa y Euroliga' },
    action: { en: 'Roster and schedule', es: 'Plantilla y calendario' },
  },
  {
    id: 'academy',
    href: '#teams',
    name: { en: 'Academy', es: 'Cantera' },
    detail: {
      en: 'Castilla and the youth sides of La Fábrica',
      es: 'El Castilla y los equipos de La Fábrica',
    },
    action: { en: 'Meet the teams', es: 'Conoce los equipos' },
  },
]

export const europeanCups = [
  1956, 1957, 1958, 1959, 1960, 1966, 1998, 2000, 2002, 2014, 2016, 2017, 2018, 2022, 2024,
]

export const otherHonours: Array<{ count: number; label: Text }> = [
  { count: 36, label: { en: 'league titles', es: 'Ligas' } },
  { count: 20, label: { en: 'Copas del Rey', es: 'Copas del Rey' } },
  { count: 13, label: { en: 'Spanish Super Cups', es: 'Supercopas de España' } },
  { count: 6, label: { en: 'UEFA Super Cups', es: 'Supercopas de Europa' } },
  { count: 5, label: { en: 'Club World Cups', es: 'Mundiales de Clubes' } },
]

export interface Credit {
  subject: Text
  author: string
  license: string
  licenseUrl: string
  source: string
}

export const credits: Credit[] = [
  {
    subject: { en: 'Matchday tifo', es: 'Tifo de día de partido' },
    author: 'Zoser',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Estadio_Santiago_Bernab%C3%A9u_Madrid.jpg',
  },
  {
    subject: { en: 'Stadium interiors', es: 'Interiores del estadio' },
    author: 'Daniel from Glasgow',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Estadio_Santiago_Bernabeu_(53988637843).jpg',
  },
  {
    subject: { en: 'Basketball', es: 'Baloncesto' },
    author: 'Zafer',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:Real_Madrid_Baloncesto_Euroleague_20260409_(1).jpg',
  },
]
