import { useState } from 'react'
import type { CSSProperties } from 'react'
import { portrait, positions, squad } from '../data/people'
import type { Position } from '../data/people'
import { useInView } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import { PlayerDialog } from './PlayerDialog'
import './Squad.css'

type Filter = 'All' | Position

const filters: Filter[] = ['All', ...positions]

export function Squad() {
  const { t } = useLang()
  const [filter, setFilter] = useState<Filter>('All')
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const [gridRef, seen] = useInView<HTMLUListElement>()
  const shown = squad.filter((player) => filter === 'All' || player.position === filter)
  const open = shown.find((player) => player.slug === openSlug)

  const step = (delta: -1 | 1) => {
    const index = shown.findIndex((player) => player.slug === openSlug)
    if (index < 0) return
    setOpenSlug(shown[(index + delta + shown.length) % shown.length].slug)
  }

  return (
    <section id="squad" className="section squad" aria-labelledby="squad-title">
      <div className="wrap">
        <div className="section__head">
          <h2 id="squad-title" className="section__title">
            {t.squad.title}
          </h2>
          <div className="chips" role="group" aria-label={t.squad.position}>
            {filters.map((option) => (
              <button
                key={option}
                type="button"
                className="chip"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
              >
                {option === 'All' ? t.squad.all(squad.length) : t.squad.plural[option]}
              </button>
            ))}
          </div>
        </div>

        <ul className={seen ? 'squad__grid is-in' : 'squad__grid'} ref={gridRef}>
          {shown.map((player, index) => {
            const photo = portrait(player.slug)
            return (
              <li
                key={player.slug}
                className="player"
                style={{ '--i': Math.min(index, 11) } as CSSProperties}
              >
                <button
                  type="button"
                  className="player__open"
                  aria-haspopup="dialog"
                  onClick={() => setOpenSlug(player.slug)}
                >
                  <span className="player__frame">
                    {photo ? (
                      <img
                        className="player__photo"
                        src={photo}
                        alt=""
                        width="480"
                        height="600"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="player__blank figures" aria-hidden="true">
                        {player.number}
                      </span>
                    )}
                  </span>
                  <span className="player__line">
                    <span className="player__number figures">{player.number}</span>
                    <span className="player__text">
                      <span className="player__name">{player.name}</span>
                      <span className="player__detail">
                        {t.squad.positions[player.position]}, {t.countries[player.country]}
                        {player.role && <span className="player__role">{t.squad.roles[player.role]}</span>}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {open && <PlayerDialog player={open} onClose={() => setOpenSlug(null)} onStep={step} />}
    </section>
  )
}
