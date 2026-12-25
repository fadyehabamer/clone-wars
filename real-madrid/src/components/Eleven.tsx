import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { emptyLineup, formations } from '../data/formations'
import { portrait, shortName, squad } from '../data/people'
import type { Player } from '../data/people'
import { useLang } from '../i18n/lang'
import './Eleven.css'

const STORAGE_KEY = 'rm-eleven'
const bySlug = new Map(squad.map((player) => [player.slug, player]))

interface Team {
  formation: string
  /** One squad slug or null per slot, in the formation's slot order. */
  lineup: Array<string | null>
}

const shapeOf = (id: string) => formations.find((formation) => formation.id === id) ?? formations[0]

/** Drops anything that cannot be right: unknown players, repeats, players out of position. */
function tidy(formation: string, lineup: unknown[]): Team {
  const shape = shapeOf(formation)
  const used = new Set<string>()
  return {
    formation: shape.id,
    lineup: shape.slots.map((slot, index) => {
      const slug = lineup[index]
      const player = typeof slug === 'string' ? bySlug.get(slug) : undefined
      if (!player || used.has(player.slug) || !slot.accepts.includes(player.position)) return null
      used.add(player.slug)
      return player.slug
    }),
  }
}

function load(): Team {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null')
    if (saved && typeof saved === 'object' && 'formation' in saved && 'lineup' in saved) {
      if (typeof saved.formation === 'string' && Array.isArray(saved.lineup)) {
        return tidy(saved.formation, saved.lineup)
      }
    }
  } catch {
    // Nothing usable saved: start with an empty pitch.
  }
  return { formation: formations[0].id, lineup: emptyLineup() }
}

/** The next empty slot after `from`, wrapping round, or null when the team is complete. */
function nextEmpty(lineup: Array<string | null>, from = -1) {
  for (let step = 1; step <= lineup.length; step++) {
    const index = (from + step) % lineup.length
    if (lineup[index] === null) return index
  }
  return null
}

export function Eleven() {
  const { t } = useLang()
  const [team, setTeam] = useState<Team>(load)
  const [active, setActive] = useState<number | null>(() => nextEmpty(team.lineup))

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(team))
    } catch {
      // The team still holds for this visit.
    }
  }, [team])

  const shape = shapeOf(team.formation)
  const activeSlot = active === null ? undefined : shape.slots[active]
  const chosen = team.lineup.filter(Boolean).length
  const candidates = activeSlot ? squad.filter((player) => activeSlot.accepts.includes(player.position)) : []

  const changeShape = (id: string) => {
    const next = tidy(id, team.lineup)
    setTeam(next)
    setActive(nextEmpty(next.lineup))
  }

  const choose = (player: Player) => {
    if (active === null) return
    const lineup = [...team.lineup]
    if (lineup[active] === player.slug) {
      // Choosing the player already in this position takes them off.
      lineup[active] = null
      setTeam({ ...team, lineup })
      return
    }
    const elsewhere = lineup.indexOf(player.slug)
    if (elsewhere >= 0) lineup[elsewhere] = null
    lineup[active] = player.slug
    setTeam({ ...team, lineup })
    setActive(nextEmpty(lineup, active))
  }

  const clear = () => {
    setTeam({ ...team, lineup: emptyLineup() })
    setActive(0)
  }

  const positionName = (index: number) => t.squad.positions[shape.slots[index].accepts[0]]
  const who = activeSlot
    ? activeSlot.accepts
        .map((position, index) => (index === 0 ? t.squad.plural[position] : t.squad.plural[position].toLowerCase()))
        .join(` ${t.and} `)
    : ''

  return (
    <section id="eleven" className="section eleven" aria-labelledby="eleven-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <h2 id="eleven-title" className="section__title">
              {t.eleven.title}
            </h2>
            <p className="eleven__lede">{t.eleven.lede}</p>
          </div>
          <div className="seg" role="group" aria-label={t.eleven.formation}>
            {formations.map((formation) => (
              <button
                key={formation.id}
                type="button"
                className="seg__option figures"
                aria-pressed={formation.id === shape.id}
                onClick={() => changeShape(formation.id)}
              >
                {formation.id}
              </button>
            ))}
          </div>
        </div>

        <div className="eleven__grid">
          <div className="pitch" role="group" aria-label={t.eleven.pitch}>
            <svg className="pitch__lines" viewBox="0 0 400 500" aria-hidden="true" focusable="false">
              <rect x="14" y="14" width="372" height="472" rx="6" />
              <line x1="14" y1="250" x2="386" y2="250" />
              <circle cx="200" cy="250" r="46" />
              <rect x="90" y="14" width="220" height="80" />
              <rect x="145" y="14" width="110" height="30" />
              <rect x="90" y="406" width="220" height="80" />
              <rect x="145" y="456" width="110" height="30" />
            </svg>

            {shape.slots.map((slot, index) => {
              const slug = team.lineup[index]
              const player = slug ? bySlug.get(slug) : undefined
              const photo = player ? portrait(player.slug) : undefined
              return (
                <button
                  key={index}
                  type="button"
                  className="spot"
                  style={{ '--x': `${slot.x}%`, '--y': `${slot.y}%` } as CSSProperties}
                  data-filled={player ? '' : undefined}
                  aria-pressed={active === index}
                  aria-label={
                    player
                      ? t.eleven.filled(positionName(index), player.name)
                      : t.eleven.empty(positionName(index))
                  }
                  onClick={() => setActive(index)}
                >
                  <span className="spot__frame">
                    {player ? (
                      photo ? (
                        <img className="spot__photo" src={photo} alt="" width="480" height="600" loading="lazy" />
                      ) : (
                        <span className="spot__number figures">{player.number}</span>
                      )
                    ) : (
                      <span className="spot__code">{t.eleven.short[slot.accepts[0]]}</span>
                    )}
                  </span>
                  <span className="spot__name">{player ? shortName(player) : ''}</span>
                </button>
              )
            })}
          </div>

          <div className="bench">
            {activeSlot && active !== null ? (
              <>
                <h3 className="bench__title">{t.eleven.who(who)}</h3>
                <ul className="bench__list">
                  {candidates.map((player) => {
                    const photo = portrait(player.slug)
                    const at = team.lineup.indexOf(player.slug)
                    return (
                      <li key={player.slug}>
                        <button
                          type="button"
                          className="bench__player"
                          aria-pressed={at === active}
                          onClick={() => choose(player)}
                        >
                          <span className="bench__face">
                            {photo && <img src={photo} alt="" width="480" height="600" loading="lazy" />}
                          </span>
                          <span className="bench__number figures">{player.number}</span>
                          <span className="bench__name">
                            {player.name}
                            {at >= 0 && at !== active && <span className="bench__placed">{t.eleven.placed}</span>}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </>
            ) : (
              <p className="bench__idle">{t.eleven.idle}</p>
            )}

            <div className="bench__foot">
              <p className="bench__progress" role="status">
                {chosen === shape.slots.length ? t.eleven.done : t.eleven.progress(chosen)}
              </p>
              <button type="button" className="btn btn--line btn--small" disabled={chosen === 0} onClick={clear}>
                {t.eleven.clear}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
