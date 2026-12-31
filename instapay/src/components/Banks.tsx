import { useState } from 'react'
import { banks, findBanks } from '../data/banks'
import { useLang } from '../i18n/lang'
import './Banks.css'

export function Banks() {
  const { t, say } = useLang()
  const b = t.banks
  const [query, setQuery] = useState('')
  const [all, setAll] = useState(false)
  const found = findBanks(query)
  const searching = query.trim() !== ''

  return (
    <section className="section banks" id="banks">
      <div className="wrap">
        <div className="banks__top">
          <div className="head">
            <h2>{b.title}</h2>
            <p>{b.lede}</p>
          </div>
          <label className="field">
            <span>{b.search}</span>
            <input
              id="bank-search"
              type="search"
              autoComplete="off"
              placeholder={b.placeholder}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
        <p className="banks__count" role="status">
          {found.length ? b.count(found.length) : b.none}
        </p>
        {/* Phones show the first twelve until asked for the rest. A search always shows every match. */}
        <ul className="banks__list" id="bank-list" data-short={!all && !searching}>
          {found.map((bank) => (
            <li key={bank.id}>
              <img src={bank.logo} alt="" width="150" height="150" loading="lazy" decoding="async" />
              <span>{say(bank.name)}</span>
            </li>
          ))}
        </ul>
        {!searching && (
          <button
            type="button"
            className="btn banks__more"
            aria-expanded={all}
            aria-controls="bank-list"
            onClick={() => setAll(!all)}
          >
            {all ? b.fewer : b.all(banks.length)}
          </button>
        )}
        <p className="note">{b.source}</p>
      </div>
    </section>
  )
}
