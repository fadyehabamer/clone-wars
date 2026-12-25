import type { CSSProperties } from 'react'
import { formatFullDate } from '../data/format'
import { portrait, positions } from '../data/people'
import { women, womenAsOf, womenCoach, womenFaces, womenGround } from '../data/sides'
import { useInView } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Roster.css'
import './Women.css'

export function Women() {
  const { lang, t } = useLang()
  const [facesRef, seen] = useInView<HTMLUListElement>()

  return (
    <section id="women" className="section women" aria-labelledby="women-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <h2 id="women-title" className="section__title">
              {t.women.title}
            </h2>
            <p className="women__lede">{t.women.lede(womenCoach, womenGround)}</p>
          </div>
        </div>

        <div className="women__grid">
          {/* The same portrait cards as the first team, for the four players with a free photo. */}
          <ul className={seen ? 'women__faces is-in' : 'women__faces'} ref={facesRef}>
            {womenFaces.map((player, index) => (
              <li key={player.number} className="player" style={{ '--i': index } as CSSProperties}>
                <span className="player__frame">
                  <img
                    className="player__photo"
                    src={portrait(player.slug as string)}
                    alt=""
                    width="480"
                    height="600"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="player__line">
                  <span className="player__number figures">{player.number}</span>
                  <span className="player__text">
                    <span className="player__name">{player.name}</span>
                    <span className="player__detail">
                      {t.squad.positions[player.position]}, {t.countries[player.country]}
                      {player.captain && <span className="player__role">{t.women.captain}</span>}
                    </span>
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="roster">
            {positions.map((position) => (
              <div key={position}>
                <h3 className="roster__title">{t.squad.plural[position]}</h3>
                <ul>
                  {women
                    .filter((player) => player.position === position)
                    .map((player) => (
                      <li key={player.number} className="roster__row">
                        <span className="roster__number figures">{player.number}</span>
                        <span className="roster__name">
                          {player.name}
                          {player.captain && <span className="roster__role">{t.women.captain}</span>}
                        </span>
                        <span className="roster__detail">{t.countries[player.country]}</span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="women__note">{t.women.asOf(formatFullDate(womenAsOf, lang))}</p>
      </div>
    </section>
  )
}
