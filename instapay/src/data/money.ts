import type { Lang } from '../i18n/lang'

/*
  InstaPay's published limits and transfer fee, as listed on instapay.eg on
  31 December 2026. Limits are per bank. The fee applies from 1 April 2025.
*/
export const LIMITS = { transfer: 70_000, day: 120_000, month: 400_000 }
export const FEE = { rate: 0.001, min: 0.5, max: 20 }

/** The fee on one transfer, rounded to the piaster. */
export function feeFor(amount: number) {
  const raw = Math.round(amount * FEE.rate * 100) / 100
  return Math.min(FEE.max, Math.max(FEE.min, raw))
}

export interface Transfer {
  day: number
  amount: number
}

/** Splits an amount into the fewest transfers one bank's limits allow, filling each day in turn. */
export function planFor(amount: number) {
  const transfers: Transfer[] = []
  let left = amount
  let day = 0
  while (left > 0) {
    day += 1
    let room = LIMITS.day
    while (left > 0 && room > 0) {
      const part = Math.min(left, room, LIMITS.transfer)
      transfers.push({ day, amount: part })
      left -= part
      room -= part
    }
  }
  return { transfers, days: day, fee: transfers.reduce((sum, item) => sum + feeFor(item.amount), 0) }
}

/** Shares a bill in whole piasters. Whatever does not divide lands on you. */
export function splitBill(total: number, people: number) {
  const piasters = Math.round(total * 100)
  const each = Math.floor(piasters / people)
  return { each: each / 100, yours: (piasters - each * (people - 1)) / 100 }
}

/** Reads what someone typed: Arabic or Western digits, with or without separators. Null if it is not an amount. */
export function parseAmount(text: string) {
  const plain = text
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/٫/g, '.')
    .replace(/[\s,٬]/g, '')
  if (!/^\d+(\.\d{0,2})?$/.test(plain)) return null
  const value = Number(plain)
  return value > 0 ? value : null
}

const whole = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const exact = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** Digits stay Western in both languages, as they are in the app. */
export const number = (value: number) => (Number.isInteger(value) ? whole : exact).format(value)

export function money(value: number, lang: Lang) {
  if (lang === 'en') return `EGP ${number(value)}`
  return value < 1 ? `${Math.round(value * 100)} قرش` : `${number(value)} جنيه`
}
