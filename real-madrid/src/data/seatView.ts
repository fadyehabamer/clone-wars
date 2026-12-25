import { MAP, PITCH } from './stadium'
import type { Section } from './stadium'

/*
  A sketch of the pitch as seen from a block: a real perspective projection of
  a 105 by 68 metre pitch from where the block sits on the map, at a height
  that grows with the tier. It shows angle and elevation, nothing more.
*/

export const VIEW = { width: 320, height: 180 }

type Vec = [number, number, number]

const METRES = 105 / PITCH.width
const HALF_LENGTH = 52.5
const HALF_WIDTH = 34
/** Eye height above the pitch for each tier, in metres. */
const EYE = [7, 16, 26, 36]
const FOCAL = 190
const NEAR = 1.5

const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const unit = (a: Vec): Vec => {
  const length = Math.hypot(a[0], a[1], a[2])
  return [a[0] / length, a[1] / length, a[2] / length]
}

function camera(section: Section) {
  // The map's y axis runs down the page, so it is flipped to keep left and right true.
  const eye: Vec = [(section.x - MAP.cx) * METRES, -(section.y - MAP.cy) * METRES, EYE[section.ring - 1]]
  const forward = unit(sub([0, 0, 0], eye))
  const right = unit(cross(forward, [0, 0, 1]))
  const up = cross(right, forward)
  /** World point to camera space: x right, y up, z depth. */
  return (point: Vec): Vec => {
    const d = sub(point, eye)
    return [dot(d, right), dot(d, up), dot(d, forward)]
  }
}

/** Where a segment crosses the near plane. */
function cut(a: Vec, b: Vec): Vec {
  const t = (NEAR - a[2]) / (b[2] - a[2])
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]
}

const toScreen = (point: Vec) =>
  `${(VIEW.width / 2 + (FOCAL * point[0]) / point[2]).toFixed(1)} ${(VIEW.height * 0.56 - (FOCAL * point[1]) / point[2]).toFixed(1)}`

/** A closed outline, keeping only the part in front of the viewer. */
function outline(points: Vec[]) {
  const kept: Vec[] = []
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length]
    if (a[2] >= NEAR) kept.push(a)
    if (a[2] >= NEAR !== b[2] >= NEAR) kept.push(cut(a, b))
  })
  return kept.length < 3 ? '' : `M${kept.map(toScreen).join('L')}Z`
}

/** An open line, drawn segment by segment so a hidden stretch leaves a gap. */
function stroke(points: Vec[]) {
  let d = ''
  for (let i = 0; i < points.length - 1; i++) {
    let a = points[i]
    let b = points[i + 1]
    if (a[2] < NEAR && b[2] < NEAR) continue
    if (a[2] < NEAR) a = cut(a, b)
    if (b[2] < NEAR) b = cut(a, b)
    d += `M${toScreen(a)}L${toScreen(b)}`
  }
  return d
}

function path(points: Vec[], closed: boolean) {
  return closed ? outline(points) : stroke(points)
}

const rectangle = (x0: number, y0: number, x1: number, y1: number): Vec[] => [
  [x0, y0, 0],
  [x1, y0, 0],
  [x1, y1, 0],
  [x0, y1, 0],
]

export interface SeatView {
  /** Mowing stripes, alternating. */
  stripes: string[]
  /** Touchlines, halfway line, centre circle and both boxes. */
  lines: string[]
  goals: string[]
}

export function seatView(section: Section): SeatView {
  const see = camera(section)
  const shape = (points: Vec[], closed = true) => path(points.map(see), closed)

  const stripes: string[] = []
  const bands = 14
  for (let i = 0; i < bands; i++) {
    const x0 = -HALF_LENGTH + (i * 2 * HALF_LENGTH) / bands
    const x1 = x0 + (2 * HALF_LENGTH) / bands
    stripes.push(shape(rectangle(x0, -HALF_WIDTH, x1, HALF_WIDTH)))
  }

  const circle: Vec[] = Array.from({ length: 40 }, (_, i) => {
    const angle = (i / 40) * Math.PI * 2
    return [9.15 * Math.cos(angle), 9.15 * Math.sin(angle), 0]
  })

  const lines = [
    shape(rectangle(-HALF_LENGTH, -HALF_WIDTH, HALF_LENGTH, HALF_WIDTH)),
    shape(
      [
        [0, -HALF_WIDTH, 0],
        [0, HALF_WIDTH, 0],
      ],
      false,
    ),
    shape(circle),
  ]
  const goals: string[] = []
  for (const end of [-1, 1]) {
    const line = end * HALF_LENGTH
    lines.push(shape(rectangle(line, -20.16, line - end * 16.5, 20.16)))
    lines.push(shape(rectangle(line, -9.16, line - end * 5.5, 9.16)))
    goals.push(
      shape(
        [
          [line, -3.66, 0],
          [line, -3.66, 2.44],
          [line, 3.66, 2.44],
          [line, 3.66, 0],
        ],
        false,
      ),
    )
  }

  return {
    stripes: stripes.filter(Boolean),
    lines: lines.filter(Boolean),
    goals: goals.filter(Boolean),
  }
}
