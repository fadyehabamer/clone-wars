import { useState } from 'react'
import type { CSSProperties } from 'react'
import { FEE, LIMITS, feeFor, money, number, parseAmount, planFor } from '../data/money'
import { useLang } from '../i18n/lang'
import './Fees.css'

const LOW = 10
const STEPS = 200
const presets = [250, 5_000, 20_000, 70_000, 300_000]

/** The slider is logarithmic, so small everyday amounts get as much room as large ones. */
const toAmount = (step: number) => {
  const raw = LOW * (LIMITS.month / LOW) ** (step / STEPS)
  const unit = 10 ** Math.max(0, Math.floor(Math.log10(raw)) - 1)
  return Math.min(LIMITS.month, Math.round(raw / unit) * unit)
}
const toStep = (amount: number) =>
  Math.round((Math.log(Math.min(LIMITS.month, Math.max(LOW, amount)) / LOW) / Math.log(LIMITS.month / LOW)) * STEPS)

export function Fees() {
  const { lang, t } = useLang()
  const f = t.fees
  const [text, setText] = useState('5000')
  // Kept apart from the amount: rounding would otherwise pull the slider back a step.
  const [step, setStep] = useState(() => toStep(5000))
  const amount = parseAmount(text)
  const over = amount !== null && amount > LIMITS.month
  const plan = amount !== null && !over ? planFor(amount) : null

  // The marker sits on the largest single transfer in the plan.
  const single = Math.min(amount ?? 0, LIMITS.transfer)
  const marker = {
    '--x': `${(single / LIMITS.transfer) * 100}%`,
    '--y': `${(single ? feeFor(single) / FEE.max : 0) * 100}%`,
  } as CSSProperties
  const type = (value: string) => {
    setText(value)
    const next = parseAmount(value)
    if (next !== null) setStep(toStep(next))
  }
  const knee = (FEE.max / FEE.rate / LIMITS.transfer) * 100

  return (
    <section className="section fees" id="fees">
      <div className="wrap">
        <div className="head">
          <h2>{f.title}</h2>
          <p>{f.lede}</p>
        </div>

        <div className="fees__grid">
          <div className="fees__form">
            <label className="field field--big">
              <span>{f.amount}</span>
              <input
                id="fee-amount"
                inputMode="decimal"
                autoComplete="off"
                value={text}
                onChange={(event) => type(event.target.value)}
                aria-invalid={amount === null}
              />
            </label>
            <input
              className="fees__slider"
              type="range"
              min={0}
              max={STEPS}
              value={step}
              aria-label={f.slide}
              aria-valuetext={amount === null ? undefined : money(amount, lang)}
              onChange={(event) => {
                const next = Number(event.target.value)
                setStep(next)
                setText(String(toAmount(next)))
              }}
            />
            <div className="fees__presets">
              {presets.map((value) => (
                <button key={value} type="button" aria-pressed={value === amount} onClick={() => type(String(value))}>
                  {number(value)}
                </button>
              ))}
            </div>
          </div>

          <div className="fees__answer" role="status">
            {plan ? (
              <>
                <p className="fees__label">{f.fee}</p>
                <p className="fees__fee">{money(plan.fee, lang)}</p>
                <p>{plan.transfers.length === 1 ? f.one : f.plan(plan.transfers.length, plan.days)}</p>
                {plan.transfers.length > 1 && (
                  <ul className="fees__plan">
                    {plan.transfers.map((item, i) => (
                      <li key={i} style={{ flexGrow: item.amount }}>
                        <span>{f.day(item.day)}</span>
                        <strong>{number(item.amount)}</strong>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <p className="fees__stop">{over ? f.over(money(LIMITS.month, lang)) : f.bad}</p>
            )}
          </div>
        </div>

        <figure className="curve">
          <figcaption>{f.chart}</figcaption>
          {/* Numbers run left to right in both languages, as they do in the app. */}
          <div className="curve__plot" dir="ltr" role="img" aria-label={f.chartAlt}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <path className="curve__area" d={`M0 100V97.5L${knee} 0H100V100Z`} />
              <path className="curve__line" d={`M0 97.5L${knee} 0H100`} vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="curve__cap" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              {f.cap}
            </span>
            {plan && <i className="curve__marker" style={marker} />}
          </div>
          <div className="curve__axis" dir="ltr" aria-hidden="true">
            <span>0</span>
            <span style={{ left: `${knee}%` }}>20,000</span>
            <span>70,000</span>
          </div>
        </figure>

        <h3 className="fees__sub">{f.limits}</h3>
        <dl className="limits">
          {(
            [
              [LIMITS.transfer, f.perTransfer],
              [LIMITS.day, f.perDay],
              [LIMITS.month, f.perMonth],
            ] as const
          ).map(([value, label]) => (
            <div key={value}>
              <dt>{label}</dt>
              <dd>{money(value, lang)}</dd>
            </div>
          ))}
        </dl>
        <p className="note">{f.balance}</p>
      </div>
    </section>
  )
}
