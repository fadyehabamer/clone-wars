import { useState } from 'react'
import { cleanName } from '../data/address'
import { useLang } from '../i18n/lang'
import './Sign.css'

const boards = ['card', 'wall', 'shutter'] as const

export function Sign() {
  const { t } = useLang()
  const s = t.sign
  const [name, setName] = useState('koshary.elhelw')
  const [board, setBoard] = useState<(typeof boards)[number]>('card')

  return (
    <section className="section sign" id="sign">
      <div className="wrap sign__grid">
        <div className="sign__form">
          <div className="head">
            <h2>{s.title}</h2>
            <p>{s.lede}</p>
          </div>
          <label className="field">
            <span>{s.name}</span>
            <input
              id="sign-name"
              dir="ltr"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              value={name}
              aria-describedby="sign-hint"
              onChange={(event) => setName(cleanName(event.target.value))}
            />
          </label>
          <p className="note" id="sign-hint">
            {s.hint}
          </p>
          <fieldset className="sign__boards">
            <legend>{s.board}</legend>
            {boards.map((id) => (
              <label key={id} className="chip">
                <input type="radio" name="board" checked={id === board} onChange={() => setBoard(id)} />
                <span>{s.boards[id]}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <figure className="sign__stage">
          <div className="board" data-board={board}>
            <p className="board__top">{s.top}</p>
            <p className="board__address">
              <bdi dir="ltr">
                {name || 'name'}
                <wbr />
                @instapay
              </bdi>
            </p>
          </div>
          <figcaption className="note">{s.note}</figcaption>
        </figure>
      </div>
    </section>
  )
}
