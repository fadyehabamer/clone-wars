import { useState } from 'react'
import { states } from '../data/content'
import { money } from '../data/money'
import { useLang } from '../i18n/lang'
import './Status.css'

export function Status() {
  const { lang, t, say } = useLang()
  const s = t.status
  const [id, setId] = useState(states[0].id)
  const state = states.find((item) => item.id === id) ?? states[0]

  return (
    <section className="section status" id="status">
      <div className="wrap">
        <div className="head">
          <h2>{s.title}</h2>
          <p>{s.lede}</p>
        </div>
        <fieldset className="status__pick">
          <legend className="sr">{s.choose}</legend>
          {states.map((item) => (
            <label key={item.id} className="chip">
              <input type="radio" name="status" checked={item.id === id} onChange={() => setId(item.id)} />
              <span>{say(item.name)}</span>
            </label>
          ))}
        </fieldset>
        <div className="track" data-state={id} aria-hidden="true">
          <i className="track__line" />
          <span className="track__stop">{s.you}</span>
          <span className="track__stop">{s.network}</span>
          <span className="track__stop">{s.them}</span>
          <strong className="track__money">{money(500, lang)}</strong>
        </div>
        <p className="status__body" role="status">
          {say(state.body)}
        </p>
      </div>
    </section>
  )
}
