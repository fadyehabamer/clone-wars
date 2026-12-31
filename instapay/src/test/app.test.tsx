import { act } from 'react'
import { createRoot } from 'react-dom/client'
import type { Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import { LangProvider } from '../i18n/LangProvider'

/*
  A click-through of the whole page in a simulated DOM. It checks behaviour and
  structure, not layout: nothing here can tell you how the page looks.
*/

let root: Root
let host: HTMLElement

const $ = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T>(selector)
const $$ = <T extends Element = HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)]
const text = (selector: string) => $(selector)?.textContent ?? ''
const click = (element: HTMLElement | null | undefined) => {
  if (!element) throw new Error('Nothing to click')
  return act(async () => element.click())
}
const type = (selector: string, value: string) =>
  act(async () => {
    const input = $<HTMLInputElement>(selector)!
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
const wait = (ms: number) => act(async () => void vi.advanceTimersByTime(ms))
const byText = (selector: string, label: string) => $$(selector).find((node) => node.textContent?.trim() === label)

async function open(search = '') {
  window.history.replaceState(null, '', `/${search}`)
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      <LangProvider>
        <App />
      </LangProvider>,
    )
  })
}

beforeEach(() => {
  vi.useFakeTimers()
  window.localStorage.clear()
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  vi.useRealTimers()
})

describe('structure', () => {
  it('has every section, one h1, unique ids and no dead in-page links', async () => {
    await open()
    expect($$('main > section').map((section) => section.id)).toEqual(
      'hero ways everyday fees split bills sign banks status safety growth start faq get'.split(' '),
    )
    expect($$('h1')).toHaveLength(1)
    const ids = $$('[id]').map((node) => node.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const link of $$('a[href^="#"]')) {
      const id = link.getAttribute('href')!.slice(1)
      // "#top" is the browser's own name for the top of the page.
      if (id !== 'top') expect(ids).toContain(id)
    }
    for (const node of $$('[aria-describedby], [aria-controls], [aria-labelledby]'))
      for (const name of ['aria-describedby', 'aria-controls', 'aria-labelledby'])
        if (node.hasAttribute(name)) expect(ids).toContain(node.getAttribute(name))
  })

  it('names every button and field, and says it is unofficial', async () => {
    await open('?lang=en')
    for (const button of $$('button')) expect(button.getAttribute('aria-label') ?? button.textContent).toBeTruthy()
    for (const input of $$<HTMLInputElement>('input'))
      expect(input.labels?.length || input.getAttribute('aria-label')).toBeTruthy()
    expect(text('.strip')).toContain('not the InstaPay website')
    expect(text('.footer')).toContain('Not affiliated')
  })
})

describe('language', () => {
  it('opens in Arabic, right to left, and switches both ways', async () => {
    await open()
    expect([document.documentElement.lang, document.documentElement.dir]).toEqual(['ar', 'rtl'])
    await click($('.header__lang'))
    expect([document.documentElement.lang, document.documentElement.dir]).toEqual(['en', 'ltr'])
    expect(window.localStorage.getItem('ip-lang')).toBe('en')
    expect(host.textContent!.replace('العربية', '')).not.toMatch(/[\u0621-\u064a]/)
    await click($('.header__lang'))
    expect(document.documentElement.dir).toBe('rtl')
  })

  it('takes ?lang=en from a link', async () => {
    await open('?lang=en')
    expect(document.documentElement.lang).toBe('en')
  })
})

describe('the hero transfer', () => {
  it('plays once by itself: asks, then answers', async () => {
    await open('?lang=en')
    expect(text('h1')).toBe('Sent. Arrived?')
    await wait(900)
    expect($('.hero')!.dataset.stage).toBe('moving')
    await wait(1100)
    expect(text('h1')).toBe('Sent. Arrived.')
    expect(text('.receipt')).toContain('EGP 180.50')
  })

  it('sends what you choose, and stops above the limit', async () => {
    await open('?lang=en')
    await click($$('.hero input[type=radio]')[3])
    expect($('.hero')!.dataset.stage).toBe('ready')
    await click($('.hero button[type=submit]'))
    await wait(1100)
    expect(text('.receipt')).toContain('EGP 6,506.50')
    await type('#hero-amount', '70001')
    expect(text('#hero-error')).toContain('EGP 70,000')
    expect($<HTMLButtonElement>('.hero button[type=submit]')!.disabled).toBe(true)
    await type('#hero-amount', '٢٥٠')
    expect(text('#hero-error')).toBe('')
  })
})

describe('the tools', () => {
  it('moves through the five ways by click and by arrow key', async () => {
    await open('?lang=en')
    await click($('#way-ipa'))
    expect(text('.ways__sample')).toBe('nour@instapay')
    await act(async () => {
      $('#way-ipa')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    })
    expect(document.activeElement?.id).toBe('way-wallet')
  })

  it('works out fees and splits large amounts', async () => {
    await open('?lang=en')
    expect(text('.fees__fee')).toBe('EGP 5')
    await click(byText('.fees__presets button', '300,000'))
    expect(text('.fees__fee')).toBe('EGP 100')
    expect($$('.fees__plan li')).toHaveLength(5)
    await type('#fee-amount', '400001')
    expect(text('.fees__stop')).toContain('EGP 400,000')
    await type('#fee-amount', 'x')
    expect(text('.fees__stop')).toContain('Type an amount')
  })

  it('lets the slider reach both ends', async () => {
    await open('?lang=en')
    await type('.fees__slider', '0')
    expect($<HTMLInputElement>('#fee-amount')!.value).toBe('10')
    await type('.fees__slider', '1')
    expect($<HTMLInputElement>('.fees__slider')!.value).toBe('1')
    await type('.fees__slider', '200')
    expect($<HTMLInputElement>('#fee-amount')!.value).toBe('400000')
  })

  it('collects a split bill one person at a time', async () => {
    await open('?lang=en')
    await click(byText('.split button', 'Ask everyone'))
    expect($$('.split li[data-state=waiting]')).toHaveLength(3)
    await wait(800)
    expect($$('.split li[data-state=paid]')).toHaveLength(1)
    await wait(800)
    await wait(800)
    expect(text('.split__done')).toContain('Everyone has paid')
    await click(byText('.split button', 'Start over'))
    expect($$('.split li[data-state=idle]')).toHaveLength(3)
  })

  it('counts bills down, cleans a sign name, and finds a bank', async () => {
    await open('?lang=en')
    for (const button of $$('.bills__list button')) await click(button)
    expect(text('.bills__left')).toBe('All paid.')
    await type('#sign-name', 'Om Ahmed! 7')
    expect(text('.board__address')).toBe('omahmed7@instapay')
    await type('#bank-search', 'misr')
    expect(text('.banks__list')).toContain('Banque Misr')
    await type('#bank-search', 'nothing like this')
    expect(text('.banks__count')).toContain('Not on the published list')
  })

  it('opens the full bank list on phones, and never shortens a search', async () => {
    await open('?lang=en')
    const short = () => $('.banks__list')!.dataset.short
    expect(short()).toBe('true')
    await click(byText('.banks button', 'Show all 31 banks'))
    expect(short()).toBe('false')
    await click(byText('.banks button', 'Show fewer'))
    expect(short()).toBe('true')
    await type('#bank-search', 'bank')
    expect(short()).toBe('false')
    expect($('.banks__more')).toBeNull()
  })

  it('shows each transfer state', async () => {
    await open('?lang=en')
    await click($$('.status input')[2])
    expect($('.track')!.dataset.state).toBe('rejected')
    expect(text('.status__body')).toContain('returns to your account')
  })

  it('scores the scam quiz', async () => {
    await open('?lang=en')
    // Calling everything a scam gets three of five.
    for (let i = 0; i < 5; i += 1) {
      await click(byText('.safety button', 'Scam'))
      await click($('.safety__card > .btn'))
    }
    expect(text('.safety__score')).toBe('You got 3 of 5')
    await click(byText('.safety button', 'Play again'))
    expect(text('.safety__of')).toBe('Message 1 of 5')
  })
})
