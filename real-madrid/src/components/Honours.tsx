import type { CSSProperties } from 'react'
import { europeanCups, otherHonours } from '../data/club'
import { useScrollVar } from '../hooks/useScroll'
import type { Progress } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Honours.css'

const latest = europeanCups[europeanCups.length - 1]

/** 0 as the list enters near the bottom of the screen, 1 by the time it reaches the upper third. */
const lighting: Progress = (rect, vh) => (vh * 0.88 - rect.top) / (vh * 0.55)

export function Honours() {
  const { t, say } = useLang()
  const yearsRef = useScrollVar<HTMLOListElement>(lighting)

  return (
    <section id="honours" className="section honours" aria-labelledby="honours-title">
      <div className="wrap honours__inner">
        <div>
          <h2 id="honours-title" className="section__title">
            {t.honours.title}
          </h2>
          <p className="honours__lede">{t.honours.lede(latest)}</p>
        </div>

        <div>
          <ol
            className="honours__years"
            aria-label={t.honours.years}
            ref={yearsRef}
          >
            {europeanCups.map((year, index) => (
              <li key={year} className="year" style={{ '--i': index } as CSSProperties}>
                {year}
              </li>
            ))}
          </ol>

          <p className="honours__others">
            {t.honours.also}{' '}
            {otherHonours.map((honour, index) => (
              <span key={honour.label.en}>
                <strong className="figures">{honour.count}</strong> {say(honour.label)}
                {index < otherHonours.length - 2 ? ', ' : index === otherHonours.length - 2 ? ` ${t.honours.and} ` : '.'}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
