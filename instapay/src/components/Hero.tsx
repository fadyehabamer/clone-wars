import { useEffect, useRef, useState } from 'react'
import { reasons } from '../data/content'
import { LIMITS, feeFor, money, parseAmount } from '../data/money'
import { prefersReducedMotion } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Hero.css'

type Stage = 'ready' | 'moving' | 'arrived'

/** How long the money takes to cross. Matches --crossing in Hero.css. */
const CROSSING = 1100

export function Hero() {
  const { lang, t, say } = useLang()
  const h = t.hero
  const [reason, setReason] = useState(reasons[0])
  const [text, setText] = useState(String(reasons[0].amount))
  const [stage, setStage] = useState<Stage>('ready')
  const [announce, setAnnounce] = useState(false)
  const timer = useRef(0)

  const amount = parseAmount(text)
  const error = amount === null ? h.bad : amount > LIMITS.transfer ? h.over(money(LIMITS.transfer, lang)) : ''

  const cross = () => {
    window.clearTimeout(timer.current)
    if (prefersReducedMotion()) {
      setStage('arrived')
      return
    }
    setStage('moving')
    timer.current = window.setTimeout(() => setStage('arrived'), CROSSING)
  }

  // One transfer plays by itself when the page opens, so the idea reads before anyone presses anything.
  useEffect(() => {
    timer.current = window.setTimeout(cross, 900)
    return () => window.clearTimeout(timer.current)
  }, [])

  const change = (value: string) => {
    window.clearTimeout(timer.current)
    setStage('ready')
    setText(value)
  }

  return (
    <section className="hero" id="hero" data-stage={stage}>
      <div className="hero__field" aria-hidden="true">
        <i className="hero__salmon" />
        <i className="hero__orange" />
      </div>

      <p className="hero__lede">{h.lede}</p>

      {/* Set like the wordmark: one word, the chevrons, the other word. */}
      <h1 className="hero__title">
        <span className="hero__word hero__word--sent">{h.sent}</span>{' '}
        <span className="hero__word hero__word--arrived">{stage === 'arrived' ? h.arrived : h.asking}</span>
      </h1>

      <form
        className="hero__from"
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          if (error) return
          setAnnounce(true)
          cross()
        }}
      >
        <fieldset className="hero__reasons">
          <legend className="sr">{h.reason}</legend>
          {reasons.map((item) => (
            <label key={item.id}>
              <input
                type="radio"
                name="reason"
                checked={item.id === reason.id}
                onChange={() => {
                  setReason(item)
                  change(String(item.amount))
                }}
              />
              <span>{say(item.label)}</span>
            </label>
          ))}
        </fieldset>

        <div className="hero__bar">
          <label className="sr" htmlFor="hero-amount">
            {h.amount}
          </label>
          <input
            id="hero-amount"
            inputMode="decimal"
            autoComplete="off"
            value={text}
            onChange={(event) => change(event.target.value)}
            aria-invalid={error !== ''}
            aria-describedby="hero-error"
          />
          <span className="hero__unit" aria-hidden="true">
            {h.unit}
          </span>
          <button className="btn btn--orange" type="submit" disabled={error !== '' || stage === 'moving'}>
            {stage === 'moving' ? h.moving : stage === 'arrived' ? h.again : h.send}
          </button>
        </div>

        <div className="hero__below">
          <p className="hero__error" id="hero-error" role="alert">
            {error}
          </p>
          {!error && <p>{h.demo}</p>}
        </div>
      </form>

      {/* The amount that travels is the receipt's own amount, so it lands exactly where it stays. */}
      <div className="hero__to" aria-live={announce ? 'polite' : 'off'} aria-busy={stage === 'moving'}>
        {stage === 'ready' || amount === null ? (
          <p className="hero__waiting">{h.waiting}</p>
        ) : (
          <div className="receipt">
            <p className="receipt__to">
              {h.to} {say(reason.to)}
            </p>
            <p className="receipt__amount">{money(amount, lang)}</p>
            <p className="receipt__detail">
              {h.detail(money(feeFor(amount), lang), money(amount + feeFor(amount), lang))}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
