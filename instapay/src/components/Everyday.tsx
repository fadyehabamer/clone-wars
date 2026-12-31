import { scenes } from '../data/content'
import { feeFor, money } from '../data/money'
import { entering, useScrollVar } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Everyday.css'

export function Everyday() {
  const { lang, t, say } = useLang()
  // Each photo starts cut at the logo's slant and opens to a full frame as it rises.
  const ref = useScrollVar<HTMLUListElement>(entering, '.scene')

  return (
    <section className="section everyday" id="everyday">
      <div className="wrap">
        <div className="head">
          <h2>{t.everyday.title}</h2>
          <p>{t.everyday.lede}</p>
        </div>
        <ul className="everyday__grid" ref={ref}>
          {scenes.map((scene) => (
            <li key={scene.id} className={`scene${scene.wide ? ' scene--wide' : ''}`}>
              <div className="scene__photo">
                <img src={scene.photo} alt={say(scene.alt)} loading="lazy" decoding="async" />
              </div>
              <p className="scene__label">{say(scene.label)}</p>
              <p className="scene__amount">{money(scene.amount, lang)}</p>
              <p className="scene__fee">
                {t.everyday.fee} {money(feeFor(scene.amount), lang)}
              </p>
            </li>
          ))}
        </ul>
        <p className="note">{t.everyday.note}</p>
      </div>
    </section>
  )
}
