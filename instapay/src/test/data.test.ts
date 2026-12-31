import { describe, expect, it } from 'vitest'
import { banks, findBanks } from '../data/banks'
import { credits, friends, messages, scenes, ways } from '../data/content'
import { LIMITS, feeFor, money, parseAmount, planFor, splitBill } from '../data/money'
import { ar } from '../i18n/ar'
import { en } from '../i18n/en'

describe('fees', () => {
  it('charges 0.1%, never under 0.50 or over 20', () => {
    expect([10, 500, 5_000, 20_000, 70_000].map(feeFor)).toEqual([0.5, 0.5, 5, 20, 20])
    expect(feeFor(1_234)).toBe(1.23)
  })

  it('keeps every plan inside the limits and loses nothing', () => {
    for (const amount of [1, 69_999, 70_000, 70_001, 120_000, 120_001, 300_000, 400_000]) {
      const { transfers, days } = planFor(amount)
      expect(transfers.reduce((sum, item) => sum + item.amount, 0)).toBe(amount)
      for (let day = 1; day <= days; day += 1) {
        const total = transfers.filter((item) => item.day === day).reduce((sum, item) => sum + item.amount, 0)
        expect(total).toBeGreaterThan(0)
        expect(total).toBeLessThanOrEqual(LIMITS.day)
      }
      expect(Math.max(...transfers.map((item) => item.amount))).toBeLessThanOrEqual(LIMITS.transfer)
    }
    expect(planFor(300_000)).toMatchObject({ days: 3, fee: 100 })
    expect(planFor(300_000).transfers).toHaveLength(5)
  })
})

describe('amounts', () => {
  it('reads Arabic and Western digits', () => {
    expect(['250', '5,000', '٢٥٠', '٥٬٠٠٠', '12.5', '١٢٫٥'].map(parseAmount)).toEqual([250, 5000, 250, 5000, 12.5, 12.5])
    expect(['', '0', 'abc', '-5', '1.234', '1.2.3'].map(parseAmount)).toEqual([null, null, null, null, null, null])
  })

  it('writes money in both languages', () => {
    expect(money(5000, 'en')).toBe('EGP 5,000')
    expect(money(0.5, 'en')).toBe('EGP 0.50')
    expect(money(5000, 'ar')).toBe('5,000 جنيه')
    expect(money(0.5, 'ar')).toBe('50 قرش')
  })

  it('splits a bill to the piaster', () => {
    for (let people = 2; people <= friends.length + 1; people += 1) {
      const { each, yours } = splitBill(100, people)
      expect(Math.round((each * (people - 1) + yours) * 100)).toBe(10_000)
      expect(yours).toBeGreaterThanOrEqual(each)
    }
  })
})

describe('content', () => {
  it('has 31 banks, each with a logo, found in either language', () => {
    expect(banks).toHaveLength(31)
    expect(new Set(banks.map((bank) => bank.id)).size).toBe(31)
    expect(banks.every((bank) => bank.logo)).toBe(true)
    expect(findBanks('الاهلي المصرى').map((bank) => bank.id)).toEqual(['nbe'])
    expect(findBanks('القاهره').map((bank) => bank.id)).toEqual(['banque-du-caire'])
    expect(findBanks('credit').map((bank) => bank.id)).toEqual(['credit-agricole'])
    expect(findBanks('zzz')).toEqual([])
  })

  it('has the same strings in both languages, none empty', () => {
    const paths = (value: unknown, path = ''): string[] =>
      value && typeof value === 'object'
        ? Object.entries(value).flatMap(([key, item]) => paths(item, `${path}.${key}`))
        : [`${path}:${value === '' ? 'empty' : typeof value}`]
    expect(paths(en)).toEqual(paths(ar))
    expect(paths(ar).filter((path) => path.endsWith(':empty'))).toEqual([])
  })

  it('uses no em dashes, and only placeholder numbers in samples', () => {
    expect(JSON.stringify([ar, en, ways, scenes, messages])).not.toMatch(/[—–]/)
    for (const way of ways) expect(way.sample).toMatch(/^(EG|01[0-9])?[0 ]+$|^nour@instapay$/)
  })

  it('credits every photo', () => {
    // One credit for each scene, and one for the seafront.
    expect(credits).toHaveLength(scenes.length + 1)
    for (const credit of credits) expect(credit.licenceUrl).toMatch(/\/by(-sa)?\/[24]\.0$/)
  })
})
