import { act } from 'react'
import { createRoot } from 'react-dom/client'
import type { Root } from 'react-dom/client'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import type App from '../App'
import type { LangProvider } from '../i18n/LangProvider'

/*
  A click-through of the whole page in a simulated DOM. It checks behaviour and
  structure, not layout: nothing here can tell you how the page looks.
*/

let AppComponent: typeof App
let Provider: typeof LangProvider
let root: Root
let host: HTMLElement

const $ = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T>(selector)
const $$ = <T extends Element = HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)]
const click = (element: Element | null | undefined) => {
  if (!element) throw new Error('Nothing to click')
  return act(async () => {
    element.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  })
}
const text = (selector: string) => $(selector)?.textContent ?? ''

beforeAll(async () => {
  // The page picks "the next match" from today's date, so the date is pinned.
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-25T12:00:00+01:00'))
  AppComponent = (await import('../App')).default
  Provider = (await import('../i18n/LangProvider')).LangProvider
})

beforeEach(async () => {
  window.localStorage.clear()
  delete document.documentElement.dataset.theme
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      <Provider>
        <AppComponent />
      </Provider>,
    )
  })
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
})

describe('page structure', () => {
  it('has every section, in order', () => {
    const ids = $$('main > section').map((section) => section.id || section.className)
    expect(ids).toEqual([
      'hero',
      'matches',
      'tickets',
      'latest',
      'squad',
      'eleven',
      'coaches',
      'teams',
      'women',
      'basketball',
      'history',
      'legends',
      'records',
      'clasico',
      'honours',
      'bernabeu',
      'matchday',
      'club',
    ])
  })

  it('points every in-page link at something that exists', () => {
    const broken = $$<HTMLAnchorElement>('a[href^="#"]')
      .map((link) => link.getAttribute('href') as string)
      .filter((href) => href !== '#top' && !document.getElementById(href.slice(1)))
    expect([...new Set(broken)]).toEqual([])
  })

  it('gives every image an alt attribute and every labelled element its label', () => {
    expect($$('img:not([alt])')).toHaveLength(0)
    const missing = $$('[aria-labelledby], [aria-controls]').filter((element) => {
      const id = element.getAttribute('aria-labelledby') ?? element.getAttribute('aria-controls')
      return !document.getElementById(id as string)
    })
    expect(missing).toHaveLength(0)
  })

  it('shows the club history, the legends and the European Cups', () => {
    expect($$('.moment')).toHaveLength(11)
    expect($$('.legend-card')).toHaveLength(10)
    expect($$('.year')).toHaveLength(15)
    expect($$('img[src*="crest"]').length).toBeGreaterThanOrEqual(2)
    expect($('.map__crest')).not.toBeNull()
  })

  it('leads with the next match on the pinned date', () => {
    expect(text('#hero-title')).toContain('Real Madrid v Getafe')
  })
})

describe('matches', () => {
  it('switches to results and filters by competition', async () => {
    await click($$('.seg__option')[1])
    expect($$('.match')).toHaveLength(6)
    await click($$('.matches .chip').find((chip) => chip.textContent === 'Copa del Rey'))
    expect($$('.match')).toHaveLength(1)
    expect(text('.match__teams')).toContain('Real Ávila')
  })

  it('shows the last five results as a form guide', () => {
    const letters = $$('.form__list .match__outcome > [aria-hidden]').map((chip) => chip.textContent)
    expect(letters).toEqual(['D', 'W', 'W', 'W', 'W'])
  })
})

describe('tickets', () => {
  const open = () => $$('.map__section:not([data-unavailable])')
  const pressed = () => $$('.seat[aria-pressed="true"]')
  const free = () => $$<HTMLButtonElement>('.seat:not([disabled])').filter((seat) => seat.getAttribute('aria-pressed') !== 'true')

  it('draws 104 blocks and refuses sold-out ones', async () => {
    const sold = $$('.map__section[data-unavailable]')
    expect(open().length + sold.length).toBe(104)
    expect(sold.length).toBeGreaterThan(2)
    await click(sold[0])
    expect($('.block')).toBeNull()
  })

  it('takes a block, seats and a reservation, then clears on a new match', async () => {
    await click(open()[10])
    const blockId = text('.block__id')
    expect($$('.seat')).toHaveLength(112)
    expect($<HTMLSelectElement>('.field__select')?.value).toBe(blockId)
    expect($$<HTMLButtonElement>('.seat[data-taken]').every((seat) => seat.disabled)).toBe(true)
    expect($<HTMLButtonElement>('.basket__go')?.disabled).toBe(true)

    const price = Number(text('.block__price .figures').replace('€', ''))
    await click(free()[0])
    await click(free()[0])
    expect(text('.basket__total')).toContain(`€${price * 2}`)

    for (let i = 0; i < 6; i++) {
      const next = free()[0]
      if (next) await click(next)
    }
    expect(pressed()).toHaveLength(6)
    await click(pressed()[0])
    expect(pressed()).toHaveLength(5)
    expect(text('.basket__go')).toBe('Reserve 5 seats')

    await click($('.basket__go'))
    expect(text('.stub')).toContain('Seats reserved')
    expect(text('.stub')).toMatch(/RM-[0-9A-Z]{5}/)
    expect(text('.stub')).toContain(`€${price * 5}`)
    expect(text('.stub')).toContain('No seats were booked')

    await click($$('.pick')[2])
    expect($('.stub')).toBeNull()
    expect($('.block')).toBeNull()
    expect($$('.legend li .figures')[0].textContent).toBe('€215')
  })

  it('picks the best seats together and sketches the view', async () => {
    await click(open()[10])
    expect($$('.view__sketch path').length).toBeGreaterThan(10)

    await click($$('.best__count')[2])
    const chosen = pressed().map((seat) => seat.getAttribute('aria-label') as string)
    expect(chosen).toHaveLength(3)
    const rows = new Set(chosen.map((label) => label.match(/Row (\d+)/)?.[1]))
    const numbers = chosen.map((label) => Number(label.match(/seat (\d+)/)?.[1]))
    expect(rows.size).toBe(1)
    expect(Math.max(...numbers) - Math.min(...numbers)).toBe(2)
    expect(text('.basket__go')).toBe('Reserve 3 seats')
  })
})

describe('squad', () => {
  it('lists 26 players and filters by position', async () => {
    // The women's section borrows the same card, so count inside the squad only.
    expect($$('.squad .player')).toHaveLength(26)
    await click($$('.squad .chip').find((chip) => chip.textContent === 'Goalkeepers'))
    expect($$('.squad .player__name').map((name) => name.textContent)).toEqual(['Thibaut Courtois', 'Andriy Lunin'])
  })

  it('opens a player, steps to the next one and closes', async () => {
    await click($$('.player__open')[0])
    expect(text('.sheet__name')).toBe('Thibaut Courtois')
    expect(text('.sheet__facts')).toContain('11 May 1992 in Bree, age 34')
    expect(text('.sheet__facts')).toContain('Chelsea')

    await click($$('.sheet__nav button')[1])
    expect(text('.sheet__name')).toBe('Andriy Lunin')
    await click($$('.sheet__nav button')[0])
    await click($$('.sheet__nav button')[0])
    expect(text('.sheet__name')).toBe('Yan Diomande')

    await click($('.sheet__close'))
    expect($('.sheet')).toBeNull()
  })
})

describe('pick your eleven', () => {
  const spots = () => $$('.spot')
  const filled = () => $$('.spot[data-filled]')
  const firstFree = () =>
    $$('.bench__player').find(
      (player) => !player.querySelector('.bench__placed') && player.getAttribute('aria-pressed') !== 'true',
    )

  it('starts empty on the goalkeeper and fills position by position', async () => {
    expect(spots()).toHaveLength(11)
    expect(filled()).toHaveLength(0)
    expect(spots()[0].getAttribute('aria-pressed')).toBe('true')
    expect($$('.bench__player')).toHaveLength(2)

    await click($$('.bench__player')[0])
    expect(spots()[0].getAttribute('aria-label')).toBe('Goalkeeper, Thibaut Courtois')
    expect(spots()[1].getAttribute('aria-pressed')).toBe('true')
    expect(text('.bench__title')).toBe('Defenders in the squad')
    expect(text('.bench__progress')).toBe('1 of 11 chosen')

    for (let i = 0; i < 10; i++) await click(firstFree())
    expect(filled()).toHaveLength(11)
    expect(text('.bench__progress')).toBe('Your eleven is ready.')
    expect(new Set(filled().map((spot) => spot.getAttribute('aria-label'))).size).toBe(11)
  })

  it('moves a player instead of fielding them twice', async () => {
    await click($$('.bench__player')[0])
    await click($$('.bench__player')[0])
    await click(spots()[2])
    await click($$('.bench__player')[0])
    expect(filled()).toHaveLength(2)
    expect(spots()[1].hasAttribute('data-filled')).toBe(false)
    expect(spots()[2].hasAttribute('data-filled')).toBe(true)
  })

  it('keeps the back five when the formation changes, remembers the team and clears it', async () => {
    for (let i = 0; i < 11; i++) await click(firstFree())
    await click($$('.eleven .seg__option').find((option) => option.textContent === '4-4-2'))
    expect(filled().length).toBeGreaterThanOrEqual(7)
    const saved = JSON.parse(window.localStorage.getItem('rm-eleven') as string)
    expect(saved.formation).toBe('4-4-2')
    expect(saved.lineup.slice(0, 5).every(Boolean)).toBe(true)

    await click($('.bench__foot .btn'))
    expect(filled()).toHaveLength(0)
    expect(spots()[0].getAttribute('aria-pressed')).toBe('true')
  })
})

describe('other sides', () => {
  it('lists the women’s squad with four portraits, and the basketball roster', () => {
    expect($$('.women .roster__row')).toHaveLength(24)
    expect($$('.women__faces img')).toHaveLength(4)
    expect($$('.women__faces img').every((img) => Boolean(img.getAttribute('src')))).toBe(true)
    expect($$('.basketball .roster__row')).toHaveLength(18)
    expect(text('.trophies')).toContain('11')
  })
})

describe('records and rivalry', () => {
  it('switches between goals, matches and Ballons d’Or', async () => {
    expect($$('.bar')).toHaveLength(10)
    expect(text('.bar .bar__value')).toContain('450')
    await click($$('.records .seg__option')[1])
    expect(text('.bar .bar__name')).toBe('Raúl')
    expect(text('.bar .bar__value')).toContain('741')
    await click($$('.records .seg__option')[2])
    expect($$('.golden__row')).toHaveLength(8)
    expect($$('.golden__year')).toHaveLength(12)
  })

  it('shows the Clásico head-to-head', () => {
    expect($$('.tally__count').map((count) => count.textContent)).toEqual(['107', '52', '106'])
    expect($$('.clasico__table tbody tr')).toHaveLength(6)
    expect(text('.clasico__lede')).toContain('265 competitive matches')
  })
})

describe('getting to the stadium', () => {
  it('lists the bus routes and formats the capacity for the language', async () => {
    expect($$('.route__line').map((line) => line.textContent)).toEqual(['14', '27', '40', '43', '120', '147', '150'])
    expect(text('.ground__lead dd')).toBe('83,186')
    await click($('.nav__lang'))
    expect(text('.ground__lead dd')).toBe('83.186')
    expect(text('#matchday-title')).toBe('Cómo llegar al Bernabéu')
  })
})

describe('header', () => {
  it('opens the menu', async () => {
    await click($('.header__toggle'))
    expect($('.nav')?.classList.contains('nav--open')).toBe(true)
    expect($('.header__toggle')?.getAttribute('aria-expanded')).toBe('true')
  })

  it('switches the whole page to Spanish and back', async () => {
    await click($('.nav__lang'))
    expect(document.documentElement.lang).toBe('es')
    expect(window.localStorage.getItem('rm-lang')).toBe('es')
    expect(text('#matches-title')).toBe('Partidos')
    expect(text('#tickets-title')).toBe('Elige tu asiento')
    expect(text('#squad-title')).toBe('Primer equipo')
    expect(text('#hero-title')).toContain('Próximo partido: Real Madrid - Getafe')
    expect(text('.hero__when')).toContain('Domingo 3 de enero')
    expect(text('.nav__lang')).toBe('English')

    await click($$('.map__section:not([data-unavailable])')[10])
    await click($$('.best__count')[1])
    expect(text('.basket__go')).toBe('Reservar 2 asientos')
    await click($$('.player__open')[0])
    expect(text('.sheet__facts')).toContain('11 de mayo de 1992 en Bree, 34 años')
    await click($('.sheet__close'))

    await click($('.nav__lang'))
    expect(document.documentElement.lang).toBe('en')
    expect(text('#matches-title')).toBe('Matches')
  })

  it('switches between day and night colours', async () => {
    const toggle = () => $('.nav__aside .btn') as HTMLElement
    expect(toggle().textContent).toBe('Night')
    await click(toggle())
    expect(document.documentElement.dataset.theme).toBe('night')
    expect(window.localStorage.getItem('rm-theme')).toBe('night')
    expect(toggle().textContent).toBe('Day')
    await click(toggle())
    expect(document.documentElement.dataset.theme).toBe('day')
  })
})
