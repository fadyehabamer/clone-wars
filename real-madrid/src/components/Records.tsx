import { useState } from 'react'
import type { CSSProperties } from 'react'
import { goldenBalls, mostAppearances, topScorers } from '../data/records'
import { useInView } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Records.css'

type View = 'goals' | 'matches' | 'golden'

const views: View[] = ['goals', 'matches', 'golden']
const goldenCount = goldenBalls.reduce((sum, winner) => sum + winner.years.length, 0)

export function Records() {
  const { t } = useLang()
  const [view, setView] = useState<View>('goals')
  const [bodyRef, seen] = useInView<HTMLDivElement>()

  const rows = view === 'matches' ? mostAppearances : topScorers
  const top = rows[0].value
  const say = view === 'matches' ? t.records.matchesValue : t.records.goalsValue
  const note =
    view === 'goals'
      ? t.records.goalsNote
      : view === 'matches'
        ? t.records.matchesNote
        : t.records.goldenNote(goldenCount, goldenBalls.length)

  return (
    <section id="records" className="section records" aria-labelledby="records-title">
      <div className="wrap">
        <div className="section__head">
          <h2 id="records-title" className="section__title">
            {t.records.title}
          </h2>
          <div className="seg" role="group" aria-label={t.records.show}>
            {views.map((option) => (
              <button
                key={option}
                type="button"
                className="seg__option"
                aria-pressed={view === option}
                onClick={() => setView(option)}
              >
                {t.records[option]}
              </button>
            ))}
          </div>
        </div>

        <div className={seen ? 'records__body is-in' : 'records__body'} ref={bodyRef}>
          <p className="records__note">{note}</p>

          {view === 'golden' ? (
            <ul className="golden">
              {goldenBalls.map((winner) => (
                <li key={winner.name} className="golden__row">
                  <span className="golden__name">{winner.name}</span>
                  <span className="golden__years">
                    {winner.years.map((year) => (
                      <span key={year} className="golden__year figures">
                        {year}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            // Keyed by view so the bars run out again when the list changes.
            <ol className="bars" key={view}>
              {rows.map((row, index) => (
                <li
                  key={row.name}
                  className="bar"
                  style={{ '--w': `${((row.value / top) * 100).toFixed(1)}%`, '--i': index } as CSSProperties}
                >
                  <span className="bar__rank figures" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="bar__who">
                    <span className="bar__name">{row.name}</span>
                    <span className="bar__years figures">{row.years}</span>
                  </span>
                  <span className="bar__track" aria-hidden="true">
                    <span className="bar__fill" />
                  </span>
                  <span className="bar__value figures">
                    <span aria-hidden="true">{row.value}</span>
                    <span className="vh">{say(row.value)}</span>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
