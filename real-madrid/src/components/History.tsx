import type { CSSProperties } from 'react'
import { moments } from '../data/history'
import { useScrollVar } from '../hooks/useScroll'
import type { Progress } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './History.css'

/** 0 when the top of the list reaches 70% down the screen, 1 when its bottom edge does. */
const through: Progress = (rect, vh) => (vh * 0.7 - rect.top) / rect.height

export function History() {
  const { t, say } = useLang()
  const listRef = useScrollVar<HTMLOListElement>(through)

  return (
    <section id="history" className="section history" aria-labelledby="history-title">
      <div className="wrap history__grid">
        <div className="history__head">
          <h2 id="history-title" className="section__title">
            {t.history.title}
          </h2>
          <p className="history__lede">{t.history.lede}</p>
        </div>

        <ol className="moments" ref={listRef} style={{ '--n': moments.length } as CSSProperties}>
          {moments.map((moment, index) => (
            <li key={moment.year} className="moment" style={{ '--i': index } as CSSProperties}>
              <p className="moment__year figures">{moment.year}</p>
              <div className="moment__body">
                <h3 className="moment__title">{say(moment.title)}</h3>
                <p className="moment__text">{say(moment.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
