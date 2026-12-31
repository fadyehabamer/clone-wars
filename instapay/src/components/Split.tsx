import { useEffect, useState } from 'react'
import { friends } from '../data/content'
import { money, parseAmount, splitBill } from '../data/money'
import { useLang } from '../i18n/lang'
import { Chevrons } from './Chevrons'
import './Split.css'

const MOST = friends.length + 1

export function Split() {
  const { lang, t, say } = useLang()
  const s = t.split
  const [text, setText] = useState('940')
  const [people, setPeople] = useState(4)
  /** Null before anyone is asked, then how many have paid. */
  const [paid, setPaid] = useState<number | null>(null)

  const total = parseAmount(text)
  const others = people - 1
  const share = total === null ? null : splitBill(total, people)
  const done = paid !== null && paid >= others

  // Replies come in one after another.
  useEffect(() => {
    if (paid === null || paid >= others) return
    const timer = window.setTimeout(() => setPaid(paid + 1), 800)
    return () => window.clearTimeout(timer)
  }, [paid, others])

  const setCount = (value: number) => {
    setPeople(value)
    setPaid(null)
  }

  return (
    <section className="section split" id="split">
      <div className="wrap split__grid">
        <div className="split__form">
          <div className="head">
            <h2>{s.title}</h2>
            <p>{s.lede}</p>
          </div>
          <label className="field">
            <span>{s.total}</span>
            <input
              id="split-total"
              inputMode="decimal"
              autoComplete="off"
              value={text}
              aria-invalid={total === null}
              aria-describedby="split-error"
              onChange={(event) => {
                setText(event.target.value)
                setPaid(null)
              }}
            />
          </label>
          <p className="split__error" id="split-error" role="alert">
            {total === null ? s.bad : ''}
          </p>
          <div className="stepper" role="group" aria-label={s.people}>
            <span className="stepper__label">{s.people}</span>
            <button type="button" aria-label={s.fewer} disabled={people <= 2} onClick={() => setCount(people - 1)}>
              −
            </button>
            <output>{people}</output>
            <button type="button" aria-label={s.more} disabled={people >= MOST} onClick={() => setCount(people + 1)}>
              +
            </button>
          </div>
          <button
            type="button"
            className="btn"
            disabled={total === null || (paid !== null && !done)}
            onClick={() => setPaid(done ? null : 0)}
          >
            {done ? s.reset : s.ask}
          </button>
        </div>

        <div className="split__table">
          <ul>
            <li data-state="you">
              <span className="split__name">{s.you}</span>
              <span className="split__state">{s.yours}</span>
              <span className="split__share">{share ? money(share.yours, lang) : ''}</span>
            </li>
            {friends.slice(0, others).map((friend, i) => {
              const state = paid === null ? 'idle' : i < paid ? 'paid' : 'waiting'
              return (
                <li key={friend.en} data-state={state}>
                  <Chevrons />
                  <span className="split__name">{say(friend)}</span>
                  <span className="split__state">{s[state]}</span>
                  <span className="split__share">{share ? money(share.each, lang) : ''}</span>
                </li>
              )
            })}
          </ul>
          <p className="split__done" role="status">
            {done ? s.done : ''}
          </p>
        </div>
      </div>
    </section>
  )
}
