import { describe, expect, it } from 'vitest'
import { formations } from '../data/formations'
import { shortName, squad } from '../data/people'
import { playerFacts } from '../data/playerFacts'
import { clasico, clasicoTotal, goldenBalls, mostAppearances, topScorers } from '../data/records'
import { seatView } from '../data/seatView'
import { basket, women, womenFaces } from '../data/sides'
import { bestSeats, priceFor, sections } from '../data/stadium'
import { en } from '../i18n/en'
import { es } from '../i18n/es'

const shape = (value: unknown): unknown =>
  typeof value === 'object' && value !== null
    ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]))
    : typeof value

describe('languages', () => {
  it('has the same entries in Spanish as in English', () => {
    expect(shape(es)).toEqual(shape(en))
  })
})

describe('squad data', () => {
  it('has facts for every player', () => {
    expect(squad.filter((player) => !playerFacts[player.slug]).map((player) => player.name)).toEqual([])
  })
})

describe('formations', () => {
  it('have eleven positions, one of them the goalkeeper', () => {
    for (const formation of formations) {
      expect(formation.slots).toHaveLength(11)
      expect(formation.slots.filter((slot) => slot.accepts.includes('Goalkeeper'))).toHaveLength(1)
      expect(formation.slots.every((slot) => slot.x > 5 && slot.x < 95 && slot.y > 5 && slot.y < 95)).toBe(true)
    }
  })

  it('has a short name for every player', () => {
    expect(squad.map(shortName).every((name) => name.length > 0 && name.length <= 12)).toBe(true)
  })
})

describe('other sides', () => {
  it('has unique shirt numbers and a portrait for each featured player', () => {
    expect(new Set(women.map((player) => player.number)).size).toBe(women.length)
    expect(new Set(basket.map((player) => player.number)).size).toBe(basket.length)
    expect(womenFaces.every(Boolean)).toBe(true)
  })
})

describe('records', () => {
  it('are sorted from the top down', () => {
    for (const rows of [topScorers, mostAppearances]) {
      const values = rows.map((row) => row.value)
      expect(values).toEqual([...values].sort((a, b) => b - a))
    }
    expect(goldenBalls.flatMap((winner) => winner.years)).toHaveLength(12)
  })

  it('add up in the Clásico table', () => {
    for (const row of clasico) expect(row.wins + row.draws + row.losses).toBe(row.played)
    expect(clasicoTotal).toEqual({ played: 265, wins: 107, draws: 52, losses: 106 })
  })
})

describe('stadium', () => {
  it('has 104 blocks with unique ids', () => {
    expect(new Set(sections.map((section) => section.id)).size).toBe(104)
  })

  it('prices European nights above league matches', () => {
    expect(priceFor('A', 'Champions League')).toBeGreaterThan(priceFor('A', 'LaLiga'))
    expect(priceFor('A', 'LaLiga')).toBeGreaterThan(priceFor('E', 'LaLiga'))
  })

  it('finds the best free run: nearest row first, then nearest the middle', () => {
    const free = Array.from({ length: 3 }, () => Array.from({ length: 8 }, () => false))
    expect(bestSeats(free, 2)).toEqual(['0-3', '0-4'])

    const frontTaken = free.map((row, index) => (index === 0 ? row.map(() => true) : row))
    expect(bestSeats(frontTaken, 3)).toEqual(['1-2', '1-3', '1-4'])

    const gaps = [[true, false, true, false, false, true, false, true]]
    expect(bestSeats(gaps, 2)).toEqual(['0-3', '0-4'])
    expect(bestSeats(gaps, 3)).toBeNull()
  })

  it('sketches a view from every block without stray numbers', () => {
    for (const section of sections) {
      const view = seatView(section)
      const all = [...view.stripes, ...view.lines, ...view.goals].join(' ')
      expect(view.stripes.length).toBeGreaterThan(0)
      expect(all).not.toMatch(/NaN|Infinity/)
    }
  })
})
