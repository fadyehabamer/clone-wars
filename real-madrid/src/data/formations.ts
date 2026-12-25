import type { Position } from './people'

export interface Slot {
  /** Who can play here. The first entry names the slot. */
  accepts: Position[]
  /** Position on the pitch in percent, from the left and from the top. Attack is upwards. */
  x: number
  y: number
}

export interface Formation {
  id: string
  slots: Slot[]
}

const keeper: Slot = { accepts: ['Goalkeeper'], x: 50, y: 89 }
const backFour: Slot[] = [
  { accepts: ['Defender'], x: 14, y: 67 },
  { accepts: ['Defender'], x: 38, y: 71 },
  { accepts: ['Defender'], x: 62, y: 71 },
  { accepts: ['Defender'], x: 86, y: 67 },
]

/* Every formation lists the goalkeeper, then defence, midfield and attack, left to right. */
export const formations: Formation[] = [
  {
    id: '4-3-3',
    slots: [
      keeper,
      ...backFour,
      { accepts: ['Midfielder'], x: 25, y: 45 },
      { accepts: ['Midfielder'], x: 50, y: 49 },
      { accepts: ['Midfielder'], x: 75, y: 45 },
      { accepts: ['Forward'], x: 17, y: 21 },
      { accepts: ['Forward'], x: 50, y: 15 },
      { accepts: ['Forward'], x: 83, y: 21 },
    ],
  },
  {
    id: '4-4-2',
    slots: [
      keeper,
      ...backFour,
      { accepts: ['Midfielder', 'Forward'], x: 14, y: 42 },
      { accepts: ['Midfielder'], x: 38, y: 46 },
      { accepts: ['Midfielder'], x: 62, y: 46 },
      { accepts: ['Midfielder', 'Forward'], x: 86, y: 42 },
      { accepts: ['Forward'], x: 35, y: 17 },
      { accepts: ['Forward'], x: 65, y: 17 },
    ],
  },
  {
    id: '4-2-3-1',
    slots: [
      keeper,
      ...backFour,
      { accepts: ['Midfielder'], x: 36, y: 51 },
      { accepts: ['Midfielder'], x: 64, y: 51 },
      { accepts: ['Forward', 'Midfielder'], x: 16, y: 31 },
      { accepts: ['Midfielder', 'Forward'], x: 50, y: 33 },
      { accepts: ['Forward', 'Midfielder'], x: 84, y: 31 },
      { accepts: ['Forward'], x: 50, y: 13 },
    ],
  },
]

export const emptyLineup = (): Array<string | null> => Array.from({ length: 11 }, () => null)
