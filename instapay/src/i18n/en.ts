import type { Dict } from './ar'

const transfers = (n: number) => (n === 1 ? 'one transfer' : `${n} transfers`)
const days = (n: number) => (n === 1 ? 'in one day' : `over ${n} days`)

export const en: Dict = {
  title: 'InstaPay, an unofficial redesign concept',
  skip: 'Skip to content',
  strip: 'An unofficial design concept, not the InstaPay website. No money moves here.',
  official: 'Official site',
  other: 'العربية',
  menu: 'Menu',
  nav: { ways: 'Ways to send', fees: 'Fees', banks: 'Banks', safety: 'Safety', faq: 'Questions' },
  getApp: 'Get the app',

  hero: {
    sent: 'Sent.',
    asking: 'Arrived?',
    arrived: 'Arrived.',
    lede: 'Send from your account to any bank account, wallet or card, at any hour.',
    reason: 'What is it for?',
    amount: 'Amount in pounds',
    send: 'Send',
    again: 'Send again',
    moving: 'On its way',
    bad: 'Type the amount in numbers, for example 250.',
    over: (limit) => `The most in one transfer is ${limit}. Split it into more than one.`,
    waiting: 'Press Send and watch this side.',
    to: 'Reached',
    unit: 'pounds',
    detail: (fee, total) => `The fee was ${fee}, so ${total} left your account.`,
    demo: 'A demo on this screen only. Nothing is transferred.',
  },

  ways: {
    title: 'Send to whatever they give you',
    lede: 'A mobile number, a payment address, even a card number. Any one of the five is enough.',
    need: 'What you need',
    steps: 'Steps in the app',
  },

  everyday: {
    title: 'From an ice cream to the rent',
    lede: 'It works the same way every time. Amounts are examples, each with the fee to send it.',
    fee: 'Fee',
    note: 'The photos show people and places in Egypt. None of them has any connection to InstaPay.',
  },

  fees: {
    title: 'What will it cost to send?',
    lede: '0.1% of the amount, never less than EGP 0.50 or more than EGP 20. Receiving is free.',
    amount: 'How much are you sending?',
    slide: 'Slide the amount',
    fee: 'Fee',
    plan: (n, d) => `That takes ${transfers(n)} ${days(d)} from the same bank.`,
    one: 'That goes through in one transfer.',
    day: (n) => `Day ${n}`,
    over: (limit) =>
      `That is over one bank's monthly limit (${limit}). Send the rest from an account at another bank, or next month.`,
    bad: 'Type an amount in numbers to see its fee.',
    chart: 'The fee on a single transfer',
    chartAlt: 'The fee rises with the amount to EGP 20 at EGP 20,000, then stays flat up to EGP 70,000.',
    cap: 'From 20,000 up: a flat EGP 20',
    limits: 'Limits for each bank',
    perTransfer: 'in one transfer',
    perDay: 'in a day',
    perMonth: 'in a month',
    balance: 'Balance checks and mini statements: the first 10 each month are free, then EGP 0.50 each.',
  },

  split: {
    title: 'Split the bill before anyone stands up',
    lede: 'Send each person a request for their share. They confirm it, and you never have to remind anyone.',
    total: 'The whole bill, in pounds',
    people: 'How many people?',
    fewer: 'One fewer',
    more: 'One more',
    you: 'You',
    ask: 'Ask everyone',
    reset: 'Start over',
    idle: 'Not asked yet',
    waiting: 'Waiting for them',
    paid: 'Paid',
    yours: 'Your share',
    done: 'Everyone has paid. Good night.',
    bad: 'Type the bill total in numbers.',
  },

  bills: {
    title: "The month's bills, one by one",
    lede: 'Press a bill when you have paid it. Amounts are examples, and each service sets its own fee.',
    left: (n) => (n === 0 ? 'All paid.' : n === 1 ? '1 bill left' : `${n} bills left`),
    paid: 'Paid',
    donate: 'You can also donate to a cause you choose, for the same fee as a transfer.',
  },

  sign: {
    title: 'Put up your address, not your account number',
    lede: 'An Instant Payment Address is a short name for your account. Write it on a sign and nobody needs the number behind it.',
    name: 'Type a name',
    hint: 'English letters, numbers and dots only.',
    board: 'Written on',
    boards: { card: 'Cardboard', wall: 'A wall', shutter: 'The shutter' },
    top: 'We take InstaPay',
    note: 'Just a preview. It does not reserve an address or check whether one is free.',
  },

  banks: {
    title: 'Is your bank here?',
    lede: 'Send from any bank on this list to any other.',
    search: 'Find your bank',
    placeholder: 'For example: NBE, Misr, CIB',
    count: (n) => (n === 1 ? '1 bank' : `${n} banks`),
    all: (n) => `Show all ${n} banks`,
    fewer: 'Show fewer',
    none: 'Not on the published list. Try its Arabic name, or ask your bank.',
    source: 'The list as published on instapay.eg on 31 December 2026.',
  },

  status: {
    title: 'Where is my money now?',
    lede: 'Every transfer ends up in one of three states.',
    you: 'Your account',
    network: 'The network',
    them: 'Their bank',
    choose: 'Transfer status',
  },

  safety: {
    title: 'Fine, or a scam?',
    lede: 'Five messages that could reach you any day. Make the call on each.',
    of: (n, all) => `Message ${n} of ${all}`,
    fine: 'Fine',
    scam: 'Scam',
    right: 'Right.',
    wrong: 'Careful, no.',
    next: 'Next message',
    finish: 'See your score',
    score: (n, all) => `You got ${n} of ${all}`,
    restart: 'Play again',
    rule: 'You type your PIN when money leaves your account. You never need it to receive.',
  },

  growth: {
    title: '24 million people use it',
    lede: 'Each mark here is a million registered users. The network went live in March 2022.',
    before: '16 million by June 2025',
    after: '8 million more by September 2026',
    volume: 'Through September 2026 the network had carried more than 2.4 billion transfers, worth around EGP 7 trillion.',
    source: 'Source: Central Bank of Egypt, reported by Ahram Online, November 2026.',
  },

  start: { title: 'Your first transfer, in four steps' },
  faq: { title: 'Questions people ask' },

  get: {
    title: 'Next time, just say it arrived.',
    lede: 'The official app, from the Egyptian Banks Company.',
    ios: 'App Store',
    android: 'Google Play',
    note: "Both buttons open the official app's own page.",
  },

  footer: {
    top: 'Back to top',
    disclaimer:
      'An unofficial practice project. Not affiliated with or endorsed by InstaPay, the Egyptian Banks Company (EBC) or the Central Bank of Egypt. The name, the logo and the bank logos belong to their owners. This page collects nothing and moves no money.',
    photos: 'Photos from Wikimedia Commons, resized and cropped:',
    code: 'The code on GitHub',
  },
}
