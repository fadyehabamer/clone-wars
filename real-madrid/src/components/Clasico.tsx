import type { CSSProperties } from 'react'
import { CLUB } from '../data/club'
import { formatFullDate } from '../data/format'
import { clasico, clasicoAsOf, clasicoGoals, clasicoTotal } from '../data/records'
import { useInView } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Clasico.css'

const RIVAL = 'Barcelona'

export function Clasico() {
  const { lang, t } = useLang()
  const [tallyRef, seen] = useInView<HTMLDivElement>()

  const parts = [
    { tone: 'wins', count: clasicoTotal.wins, label: t.clasico.wins },
    { tone: 'draws', count: clasicoTotal.draws, label: t.clasico.draws },
    { tone: 'losses', count: clasicoTotal.losses, label: t.clasico.losses },
  ]

  return (
    <section id="clasico" className="section clasico" aria-labelledby="clasico-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <h2 id="clasico-title" className="section__title">
              {t.clasico.title}
            </h2>
            <p className="clasico__lede">
              {t.clasico.lede(clasicoTotal.played, formatFullDate(clasicoAsOf, lang))}
            </p>
          </div>
        </div>

        {/* Three stadiums side by side, each as long as its share of the matches. */}
        <div className={seen ? 'tally is-in' : 'tally'} ref={tallyRef}>
          {parts.map((part, index) => (
            <p
              key={part.tone}
              className={`tally__part tally__part--${part.tone}`}
              style={{ '--v': part.count, '--i': index } as CSSProperties}
            >
              <span className="tally__count figures">{part.count}</span>
              <span className="tally__label">{part.label}</span>
            </p>
          ))}
        </div>

        <p className="clasico__goals">{t.clasico.goals(clasicoGoals.scored, clasicoGoals.conceded)}</p>

        <table className="clasico__table figures">
          <caption className="vh">{t.clasico.byCompetition}</caption>
          <thead>
            <tr>
              <th scope="col">{t.clasico.competition}</th>
              <th scope="col">{t.clasico.played}</th>
              <th scope="col">{CLUB}</th>
              <th scope="col">{t.clasico.draws}</th>
              <th scope="col">{RIVAL}</th>
              <td className="split" aria-hidden="true" />
            </tr>
          </thead>
          <tbody>
            {clasico.map((row) => (
              <tr key={row.competition}>
                <th scope="row">{row.competition}</th>
                <td>{row.played}</td>
                <td>{row.wins}</td>
                <td>{row.draws}</td>
                <td>{row.losses}</td>
                <td className="split" aria-hidden="true">
                  <span className="split__bar">
                    <span className="split__wins" style={{ flexGrow: row.wins }} />
                    <span className="split__draws" style={{ flexGrow: row.draws }} />
                    <span className="split__losses" style={{ flexGrow: row.losses }} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
