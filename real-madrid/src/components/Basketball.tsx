import { photoSets, photos } from '../data/club'
import { basket, basketArena, basketCoach, basketHonours } from '../data/sides'
import { entering, useScrollVar } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Basketball.css'
import './Roster.css'

export function Basketball() {
  const { t, say } = useLang()
  const figureRef = useScrollVar<HTMLElement>(entering)
  const metres = new Intl.NumberFormat(t.locale, { minimumFractionDigits: 2 })

  return (
    <section id="basketball" className="section basketball" aria-labelledby="basketball-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <h2 id="basketball-title" className="section__title">
              {t.basketball.title}
            </h2>
            <p className="basketball__lede">{t.basketball.lede(basketCoach, basketArena)}</p>
          </div>
        </div>

        <div className="basketball__grid">
          <div>
            <figure className="basketball__figure" ref={figureRef}>
              <img
                className="basketball__photo"
                sizes="(min-width: 60rem) 44vw, 94vw"
                srcSet={photoSets.basketWide}
                src={photos.basketWide}
                alt={t.basketball.photoAlt}
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="basketball__credit">
                {t.photoBy}{' '}
                <a href="https://commons.wikimedia.org/wiki/File:Real_Madrid_Baloncesto_Euroleague_20260409_(1).jpg">
                  Zafer
                </a>
                , CC BY 4.0
              </figcaption>
            </figure>

            <dl className="trophies">
              {basketHonours.map((honour) => (
                <div key={honour.label.en}>
                  <dd className="figures">{honour.count}</dd>
                  <dt>{say(honour.label)}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="roster__title">{t.basketball.roster}</h3>
            <ul className="basketball__roster">
              {basket.map((player) => (
                <li key={player.number} className="roster__row">
                  <span className="roster__number figures">{player.number}</span>
                  <span className="roster__name">
                    {player.name}
                    {player.captain && <span className="roster__role">{t.basketball.captain}</span>}
                  </span>
                  <span className="roster__detail">
                    {t.basketball.positions[player.position]}, {metres.format(player.height)} m
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
