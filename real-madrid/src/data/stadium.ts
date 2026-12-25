import type { Competition } from './club'

/*
  A schematic of the Santiago Bernabéu bowl for the seat map.
  Drawn with the pitch running left to right: Lateral Este on top, Lateral Oeste
  (the Castellana side) below, Fondo Norte left and Fondo Sur right.

  Geometry: four rings of blocks offset from a core rectangle. Straight blocks
  along the sides, quarter-ring blocks in the corners.
*/

export const MAP = { width: 1000, height: 700, cx: 500, cy: 350 }

const CORE = { x0: 345, x1: 655, y0: 267, y1: 433 }

/** Inner and outer offset of each ring from the core rectangle. */
const RINGS: Array<[number, number]> = [
  [56, 96],
  [101, 141],
  [146, 186],
  [191, 231],
]

/** Four tiers, numbered from the pitch outwards. Their names live with the interface strings. */
export const TIERS = RINGS.length

/** Clockwise from the east stand. Names live with the interface strings. */
export type StandId = 'este' | 'se' | 'sur' | 'so' | 'oeste' | 'no' | 'norte' | 'ne'

export type Zone = 'lateral' | 'fondo' | 'corner'
export type Category = 'A' | 'B' | 'C' | 'D' | 'E'

export interface Section {
  id: string
  ring: number
  stand: StandId
  zone: Zone
  category: Category
  /** SVG path in the horizontal layout. */
  path: string
  /** Centre of the block, for its number. */
  x: number
  y: number
  /** The directors' box is drawn but never on sale. */
  closed: boolean
}

const CATEGORY: Record<Zone, Category[]> = {
  lateral: ['A', 'B', 'C', 'D'],
  corner: ['B', 'C', 'D', 'E'],
  fondo: ['C', 'D', 'E', 'E'],
}

const n = (value: number) => Number(value.toFixed(1))

function straight(x0: number, y0: number, x1: number, y1: number) {
  return `M${n(x0)} ${n(y0)}H${n(x1)}V${n(y1)}H${n(x0)}Z`
}

function arc(cx: number, cy: number, inner: number, outer: number, from: number, to: number) {
  const rad = (degrees: number) => (degrees * Math.PI) / 180
  const point = (radius: number, degrees: number) =>
    `${n(cx + radius * Math.cos(rad(degrees)))} ${n(cy + radius * Math.sin(rad(degrees)))}`
  return (
    `M${point(outer, from)}A${outer} ${outer} 0 0 1 ${point(outer, to)}` +
    `L${point(inner, to)}A${inner} ${inner} 0 0 0 ${point(inner, from)}Z`
  )
}

function buildSections(): Section[] {
  const sections: Section[] = []
  const { x0, x1, y0, y1 } = CORE
  const sideStep = (x1 - x0) / 6
  const endStep = (y1 - y0) / 3

  RINGS.forEach(([inner, outer], ringIndex) => {
    const ring = ringIndex + 1
    const mid = (inner + outer) / 2
    const blocks: Array<Omit<Section, 'id' | 'ring' | 'category' | 'closed'>> = []

    const corner = (cx: number, cy: number, start: number, stand: StandId) => {
      for (let i = 0; i < 2; i++) {
        const from = start + i * 45
        const angle = ((from + 22.5) * Math.PI) / 180
        blocks.push({
          stand,
          zone: 'corner',
          path: arc(cx, cy, inner, outer, from, from + 45),
          x: cx + mid * Math.cos(angle),
          y: cy + mid * Math.sin(angle),
        })
      }
    }

    // Clockwise from the north end of the east stand.
    for (let i = 0; i < 6; i++) {
      const left = x0 + i * sideStep
      blocks.push({
        stand: 'este',
        zone: 'lateral',
        path: straight(left, y0 - outer, left + sideStep, y0 - inner),
        x: left + sideStep / 2,
        y: y0 - mid,
      })
    }
    corner(x1, y0, -90, 'se')
    for (let i = 0; i < 3; i++) {
      const top = y0 + i * endStep
      blocks.push({
        stand: 'sur',
        zone: 'fondo',
        path: straight(x1 + inner, top, x1 + outer, top + endStep),
        x: x1 + mid,
        y: top + endStep / 2,
      })
    }
    corner(x1, y1, 0, 'so')
    for (let i = 0; i < 6; i++) {
      const right = x1 - i * sideStep
      blocks.push({
        stand: 'oeste',
        zone: 'lateral',
        path: straight(right - sideStep, y1 + inner, right, y1 + outer),
        x: right - sideStep / 2,
        y: y1 + mid,
      })
    }
    corner(x0, y1, 90, 'no')
    for (let i = 0; i < 3; i++) {
      const bottom = y1 - i * endStep
      blocks.push({
        stand: 'norte',
        zone: 'fondo',
        path: straight(x0 - outer, bottom - endStep, x0 - inner, bottom),
        x: x0 - mid,
        y: bottom - endStep / 2,
      })
    }
    corner(x0, y0, 180, 'ne')

    blocks.forEach((block, index) => {
      const id = `${ring}${String(index + 1).padStart(2, '0')}`
      sections.push({
        ...block,
        id,
        ring,
        category: CATEGORY[block.zone][ringIndex],
        // The two central lower blocks of the west stand hold the directors' box.
        closed: ring === 1 && (index === 15 || index === 16),
      })
    })
  })

  return sections
}

export const sections = buildSections()
export const sectionById = new Map(sections.map((section) => [section.id, section]))

/** Outline of the whole bowl, just outside the top ring. */
export const BOWL = {
  x: CORE.x0 - 240,
  y: CORE.y0 - 240,
  width: CORE.x1 - CORE.x0 + 480,
  height: CORE.y1 - CORE.y0 + 480,
  radius: 240,
}

export const PITCH = { x: 320, y: 233.5, width: 360, height: 233 }

/** Where each stand's name sits, outside the bowl. */
export const standLabels = [
  { stand: 'este', x: 500, y: CORE.y0 - 262, side: 'top' },
  { stand: 'oeste', x: 500, y: CORE.y1 + 262, side: 'bottom' },
  { stand: 'norte', x: CORE.x0 - 262, y: 350, side: 'left' },
  { stand: 'sur', x: CORE.x1 + 262, y: 350, side: 'right' },
] as const

/* Prices */

const BASE_PRICE: Record<Category, number> = { A: 165, B: 125, C: 95, D: 70, E: 45 }
const FACTOR: Record<Competition, number> = { LaLiga: 1, 'Champions League': 1.3, 'Copa del Rey': 0.8 }

export const categories: Category[] = ['A', 'B', 'C', 'D', 'E']

export function priceFor(category: Category, competition: Competition) {
  return Math.round((BASE_PRICE[category] * FACTOR[competition]) / 5) * 5
}

/* Availability. Demo data: stable for a given match, different between matches. */

export const ROWS = 8
export const SEATS_PER_ROW = 14
export const MAX_SEATS = 6

function hash(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  // Final mix, so strings that differ by one character land far apart.
  h ^= h >>> 16
  h = Math.imul(h, 0x85ebca6b)
  h ^= h >>> 13
  h = Math.imul(h, 0xc2b2ae35)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

export interface Availability {
  soldOut: boolean
  /** taken[row][seat] */
  taken: boolean[][]
  free: number
}

export function availabilityFor(matchId: string, section: Section): Availability {
  const demand = hash(`${matchId}:${section.id}`)
  const soldOut = section.closed || demand < 0.14
  const takenShare = soldOut ? 1 : 0.2 + demand * 0.6
  let free = 0
  const taken = Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: SEATS_PER_ROW }, (_, seat) => {
      const isTaken = soldOut || hash(`${matchId}:${section.id}:${row}:${seat}`) < takenShare
      if (!isTaken) free++
      return isTaken
    }),
  )
  return { soldOut: soldOut || free === 0, taken, free }
}

/**
 * The best run of `count` free seats side by side in a block: the row nearest
 * the pitch first, then the run nearest the middle of that row.
 * Returns seat keys ("row-seat"), or null when no such run is left.
 */
export function bestSeats(taken: boolean[][], count: number): string[] | null {
  let bestRow = -1
  let bestStart = -1
  let bestScore = Infinity
  for (let row = 0; row < taken.length; row++) {
    const seats = taken[row]
    for (let start = 0; start + count <= seats.length; start++) {
      if (seats.slice(start, start + count).some(Boolean)) continue
      const offCentre = Math.abs(start + (count - 1) / 2 - (seats.length - 1) / 2)
      const score = row * seats.length + offCentre
      if (score < bestScore) {
        bestScore = score
        bestRow = row
        bestStart = start
      }
    }
  }
  if (bestRow < 0) return null
  return Array.from({ length: count }, (_, i) => `${bestRow}-${bestStart + i}`)
}

export function bookingReference(matchId: string, sectionId: string, seats: string[]) {
  const code = Math.floor(hash(`${matchId}:${sectionId}:${seats.join(',')}`) * 36 ** 5)
  return `RM-${code.toString(36).toUpperCase().padStart(5, '0')}`
}
