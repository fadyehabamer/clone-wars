import { useState } from 'react'
import { bills } from '../data/content'
import { money } from '../data/money'
import { useLang } from '../i18n/lang'
import './Bills.css'

export function Bills() {
  const { lang, t, say } = useLang()
  const [paid, setPaid] = useState<string[]>([])

  const toggle = (id: string) =>
    setPaid((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]))

  return (
    <section className="section bills" id="bills">
      <div className="wrap">
        <div className="head">
          <h2>{t.bills.title}</h2>
          <p>{t.bills.lede}</p>
        </div>
        <ul className="bills__list">
          {bills.map((bill) => {
            const done = paid.includes(bill.id)
            return (
              <li key={bill.id}>
                <button type="button" aria-pressed={done} onClick={() => toggle(bill.id)}>
                  <span className="bills__name">{say(bill.name)}</span>
                  <span className="bills__amount">{done ? t.bills.paid : money(bill.amount, lang)}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <div className="bills__foot">
          <p className="bills__left" role="status">
            {t.bills.left(bills.length - paid.length)}
          </p>
          <p>{t.bills.donate}</p>
        </div>
      </div>
    </section>
  )
}
