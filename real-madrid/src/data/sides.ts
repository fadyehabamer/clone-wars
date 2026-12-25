import type { Text } from '../i18n/lang'
import type { Country, Position } from './people'

/* The women's team and the basketball team, as listed on Wikipedia on 25 December 2026. */

export interface WomenPlayer {
  number: number
  name: string
  position: Position
  country: Country
  /** Set for the four players who have a portrait in src/assets/people. */
  slug?: string
  captain?: boolean
}

export const womenAsOf = '2026-08-25'
export const womenCoach = 'Pau Quesada'
export const womenGround = 'Estadio Alfredo Di Stéfano'

export const women: WomenPlayer[] = [
  { number: 1, name: 'Merle Frohms', position: 'Goalkeeper', country: 'Germany', slug: 'merle-frohms' },
  { number: 13, name: 'Laia López', position: 'Goalkeeper', country: 'Spain' },

  { number: 2, name: 'Noe Bejarano', position: 'Defender', country: 'Spain' },
  { number: 3, name: 'Janou Levels', position: 'Defender', country: 'Netherlands' },
  { number: 4, name: 'Silvia Cristóbal', position: 'Defender', country: 'Spain' },
  { number: 14, name: 'María Méndez', position: 'Defender', country: 'Spain' },
  { number: 19, name: 'Eva Navarro', position: 'Defender', country: 'Spain' },
  { number: 21, name: 'Sara Holmgaard', position: 'Defender', country: 'Denmark' },
  { number: 22, name: 'Bella Andersson', position: 'Defender', country: 'Sweden' },
  { number: 23, name: 'Maëlle Lakrar', position: 'Defender', country: 'France' },

  { number: 6, name: 'Sandie Toletti', position: 'Midfielder', country: 'France' },
  { number: 8, name: 'Sara Däbritz', position: 'Midfielder', country: 'Germany', slug: 'sara-dabritz' },
  { number: 15, name: 'Irune Dorado', position: 'Midfielder', country: 'Spain' },
  { number: 16, name: 'Filippa Angeldahl', position: 'Midfielder', country: 'Sweden' },
  { number: 17, name: 'Andreia Jacinto', position: 'Midfielder', country: 'Portugal' },
  { number: 20, name: 'Elisa Senß', position: 'Midfielder', country: 'Germany' },
  { number: 24, name: 'Arianna Caruso', position: 'Midfielder', country: 'Italy' },

  { number: 5, name: 'Paula Comendador', position: 'Forward', country: 'Spain' },
  { number: 7, name: 'Lotte Keukelaar', position: 'Forward', country: 'Netherlands' },
  { number: 9, name: 'Signe Bruun', position: 'Forward', country: 'Denmark' },
  {
    number: 10,
    name: 'Athenea del Castillo',
    position: 'Forward',
    country: 'Spain',
    slug: 'athenea-del-castillo',
    captain: true,
  },
  { number: 11, name: 'Lineth Beerensteyn', position: 'Forward', country: 'Netherlands' },
  { number: 12, name: 'Felicia Schröder', position: 'Forward', country: 'Sweden' },
  { number: 18, name: 'Linda Caicedo', position: 'Forward', country: 'Colombia', slug: 'linda-caicedo' },
]

/** The four with a free portrait, in the order they are shown. */
export const womenFaces = ['athenea-del-castillo', 'linda-caicedo', 'sara-dabritz', 'merle-frohms'].map(
  (slug) => women.find((player) => player.slug === slug) as WomenPlayer,
)

export type Court = 'PG' | 'G' | 'GF' | 'F' | 'PF' | 'FC' | 'C'

export interface BasketPlayer {
  number: number
  name: string
  position: Court
  /** Metres. */
  height: number
  captain?: boolean
}

export const basketCoach = 'Pedro Martínez'
export const basketArena = 'Movistar Arena'

export const basket: BasketPlayer[] = [
  { number: 1, name: 'Nick Smith Jr.', position: 'PG', height: 1.88 },
  { number: 3, name: 'Timothé Luwawu-Cabarrot', position: 'GF', height: 2.0 },
  { number: 4, name: 'Jaime Pradilla', position: 'FC', height: 2.05 },
  { number: 6, name: 'Alberto Abalde', position: 'GF', height: 2.02 },
  { number: 7, name: 'Facundo Campazzo', position: 'PG', height: 1.8 },
  { number: 8, name: 'Chuma Okeke', position: 'F', height: 2.01 },
  { number: 9, name: 'Gabriele Procida', position: 'GF', height: 2.01 },
  { number: 12, name: 'Théo Maledon', position: 'G', height: 1.97 },
  { number: 14, name: 'Gabriel Deck', position: 'F', height: 1.98 },
  { number: 15, name: 'Pablo Mera', position: 'G', height: 1.91 },
  { number: 16, name: 'Usman Garuba', position: 'FC', height: 2.03 },
  { number: 20, name: 'Mikael Jantunen', position: 'PF', height: 2.04 },
  { number: 22, name: 'Edy Tavares', position: 'C', height: 2.22 },
  { number: 23, name: 'Sergio Llull', position: 'GF', height: 1.91, captain: true },
  { number: 24, name: 'Andrés Feliz', position: 'G', height: 1.88 },
  { number: 30, name: 'Damian Jones', position: 'C', height: 2.11 },
  { number: 33, name: 'Olivier Sarr', position: 'C', height: 2.15 },
  { number: 44, name: 'Eli Ndiaye', position: 'FC', height: 2.04 },
]

export const basketHonours: Array<{ count: number; label: Text }> = [
  { count: 11, label: { en: 'EuroLeague titles', es: 'Euroligas' } },
  { count: 38, label: { en: 'Spanish league titles', es: 'Ligas' } },
  { count: 29, label: { en: 'Copas del Rey', es: 'Copas del Rey' } },
]
