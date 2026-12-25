import { useMemo, useState } from 'react'
import crest from '../assets/crest.svg'
import { CLUB, fixtures } from '../data/club'
import { formatClock, formatLongDay, formatShortDay } from '../data/format'
import { VIEW, seatView } from '../data/seatView'
import {
  BOWL,
  MAP,
  MAX_SEATS,
  PITCH,
  TIERS,
  availabilityFor,
  bestSeats,
  bookingReference,
  categories,
  priceFor,
  sectionById,
  sections,
  standLabels,
} from '../data/stadium'
import type { Availability, Section } from '../data/stadium'
import { useInView, useMediaQuery } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Tickets.css'

const homeFixtures = fixtures.filter((fixture) => fixture.home)
const loadedAt = Date.now()
const firstOpen =
  homeFixtures.find((fixture) => Date.parse(fixture.kickoff) > loadedAt) ?? homeFixtures[0]

const euro = (amount: number) => `€${amount}`
const seatCounts = Array.from({ length: MAX_SEATS }, (_, index) => index + 1)
const rings = Array.from({ length: TIERS }, (_, index) => index + 1)
const standsInOrder = [...new Set(sections.map((section) => section.stand))]

/** Maps a point from the horizontal drawing to the upright one used on phones. */
const upright = (x: number, y: number) => ({ x: MAP.height - y, y: x })

interface MapProps {
  vertical: boolean
  availability: Map<string, Availability>
  selectedId: string | null
  activeId: string | null
  onPick: (id: string) => void
  onActive: (id: string | null) => void
}

function StadiumMap({ vertical, availability, selectedId, activeId, onPick, onActive }: MapProps) {
  const { t } = useLang()
  const selected = selectedId ? sectionById.get(selectedId) : undefined
  const active = activeId ? sectionById.get(activeId) : undefined
  const halfway = PITCH.x + PITCH.width / 2
  const middle = PITCH.y + PITCH.height / 2
  const centre = vertical ? upright(MAP.cx, MAP.cy) : { x: MAP.cx, y: MAP.cy }

  return (
    <svg
      className="map"
      viewBox={vertical ? '-22 0 744 1000' : '0 -22 1000 744'}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id="map-sold" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" className="map__sold-ground" />
          <line x1="0" y1="0" x2="0" y2="7" className="map__sold-line" />
        </pattern>
      </defs>

      <g transform={vertical ? `translate(${MAP.height} 0) rotate(90)` : undefined}>
        <rect
          className="map__bowl"
          x={BOWL.x}
          y={BOWL.y}
          width={BOWL.width}
          height={BOWL.height}
          rx={BOWL.radius}
        />

        <g className="map__pitch">
          <rect x={PITCH.x} y={PITCH.y} width={PITCH.width} height={PITCH.height} rx="3" />
          <line x1={halfway} y1={PITCH.y} x2={halfway} y2={PITCH.y + PITCH.height} />
          <circle cx={halfway} cy={middle} r="31.4" />
          <rect x={PITCH.x} y={middle - 69.1} width="56.6" height="138.2" />
          <rect x={PITCH.x} y={middle - 31.4} width="18.9" height="62.8" />
          <rect x={PITCH.x + PITCH.width - 56.6} y={middle - 69.1} width="56.6" height="138.2" />
          <rect x={PITCH.x + PITCH.width - 18.9} y={middle - 31.4} width="18.9" height="62.8" />
        </g>

        {rings.map((ring) => (
          <g key={ring} className="map__ring" style={{ transitionDelay: `${(ring - 1) * 130}ms` }}>
            {sections
              .filter((section) => section.ring === ring)
              .map((section) => {
                const unavailable = availability.get(section.id)?.soldOut ?? true
                return (
                  <path
                    key={section.id}
                    d={section.path}
                    className={`map__section map__section--${section.category}`}
                    data-unavailable={unavailable || undefined}
                    style={unavailable ? { fill: 'url(#map-sold)' } : undefined}
                    onClick={unavailable ? undefined : () => onPick(section.id)}
                    onPointerEnter={() => onActive(section.id)}
                    onPointerLeave={() => onActive(null)}
                  />
                )
              })}
          </g>
        ))}

        {!vertical && (
          <g className="map__numbers">
            {sections.map((section) => (
              <text
                key={section.id}
                x={section.x}
                y={section.y}
                className={`map__number map__number--${section.category}`}
                data-unavailable={availability.get(section.id)?.soldOut || undefined}
              >
                {section.id}
              </text>
            ))}
          </g>
        )}

        {selected && (
          <>
            <path d={selected.path} className="map__selected" />
            <circle cx={selected.x} cy={selected.y} r="8" className="map__pin" />
          </>
        )}
        {active && active.id !== selectedId && <path d={active.path} className="map__active" />}
      </g>

      <image
        href={crest}
        x={centre.x - 15}
        y={centre.y - 20}
        width="30"
        height="40"
        className="map__crest"
      />

      {standLabels.map((label) => {
        const point = vertical ? upright(label.x, label.y) : label
        const turn = vertical
          ? { top: 90, bottom: -90, left: 0, right: 0 }[label.side]
          : { top: 0, bottom: 0, left: -90, right: 90 }[label.side]
        return (
          <text
            key={label.stand}
            className="map__stand"
            x={point.x}
            y={point.y}
            transform={turn ? `rotate(${turn} ${point.x} ${point.y})` : undefined}
          >
            {t.tickets.stands[label.stand]}
          </text>
        )
      })}
    </svg>
  )
}

/** The pitch as it looks from a block: angle and height only. */
function SeatView({ section }: { section: Section }) {
  const { t } = useLang()
  const view = useMemo(() => seatView(section), [section])
  return (
    <figure className="view">
      <svg
        className="view__sketch"
        viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
        role="img"
        aria-label={t.tickets.view(section.id)}
      >
        {view.stripes.map((d, index) => (
          <path key={index} d={d} className={index % 2 === 0 ? 'view__turf' : 'view__turf view__turf--alt'} />
        ))}
        {view.lines.map((d, index) => (
          <path key={index} d={d} className="view__line" />
        ))}
        {view.goals.map((d, index) => (
          <g key={index}>
            <path d={d} className="view__goal-edge" />
            <path d={d} className="view__goal" />
          </g>
        ))}
      </svg>
      <figcaption className="view__caption">
        <strong>{t.tickets.view(section.id)}</strong>
        <span>{t.tickets.viewNote}</span>
      </figcaption>
    </figure>
  )
}

export function Tickets() {
  const { lang, t } = useLang()
  const [matchId, setMatchId] = useState(firstOpen.id)
  const [sectionId, setSectionId] = useState<string | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [seats, setSeats] = useState<string[]>([])
  const [reserved, setReserved] = useState(false)
  /** The party size that could not be seated together, if the last "pick for me" failed. */
  const [noRoomFor, setNoRoomFor] = useState<number | null>(null)
  const [mapRef, mapSeen] = useInView<HTMLDivElement>()
  const vertical = useMediaQuery('(max-width: 40rem)')

  const match = homeFixtures.find((fixture) => fixture.id === matchId) ?? firstOpen
  const availability = useMemo(
    () => new Map(sections.map((section) => [section.id, availabilityFor(matchId, section)])),
    [matchId],
  )

  const section = sectionId ? sectionById.get(sectionId) : undefined
  const sectionSeats = section ? availability.get(section.id) : undefined
  const price = section ? priceFor(section.category, match.competition) : 0
  const shown = (activeId ? sectionById.get(activeId) : undefined) ?? section
  const shownSeats = shown ? availability.get(shown.id) : undefined

  const describe = (item: Section) =>
    `${t.tickets.stands[item.stand]}, ${t.tickets.tiers[item.ring - 1].toLowerCase()}`
  const seatLabel = (key: string) => {
    const [row, seat] = key.split('-').map(Number)
    return t.tickets.seat(row + 1, seat + 1)
  }

  const chooseMatch = (id: string) => {
    setMatchId(id)
    setSectionId(null)
    setSeats([])
    setReserved(false)
    setNoRoomFor(null)
  }

  const chooseSection = (id: string | null) => {
    setSectionId(id)
    setSeats([])
    setReserved(false)
    setNoRoomFor(null)
  }

  const toggleSeat = (key: string) => {
    setNoRoomFor(null)
    setSeats((current) =>
      current.includes(key)
        ? current.filter((seat) => seat !== key)
        : current.length < MAX_SEATS
          ? [...current, key]
          : current,
    )
  }

  const pickBest = (count: number) => {
    if (!sectionSeats) return
    const found = bestSeats(sectionSeats.taken, count)
    setNoRoomFor(found ? null : count)
    if (found) setSeats(found)
  }

  const matchName = `${CLUB} ${t.versus} ${match.opponent}`
  const matchWhen = `${formatLongDay(match.kickoff, lang)}, ${match.timeConfirmed ? formatClock(match.kickoff, lang) : t.tickets.tbc}`

  return (
    <section id="tickets" className="section tickets" aria-labelledby="tickets-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <h2 id="tickets-title" className="section__title">
              {t.tickets.title}
            </h2>
            <p className="tickets__lede">{t.tickets.lede(MAX_SEATS)}</p>
          </div>
          <div className="picks" role="group" aria-label={t.tickets.match}>
            {homeFixtures.map((fixture) => (
              <button
                key={fixture.id}
                type="button"
                className="pick"
                aria-pressed={fixture.id === matchId}
                onClick={() => chooseMatch(fixture.id)}
              >
                <span className="pick__name">{fixture.opponent}</span>
                <span className="pick__date figures">{formatShortDay(fixture.kickoff, lang)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="tickets__grid">
          <div className={mapSeen ? 'tickets__map is-in' : 'tickets__map'} ref={mapRef}>
            <StadiumMap
              vertical={vertical}
              availability={availability}
              selectedId={sectionId}
              activeId={activeId}
              onPick={chooseSection}
              onActive={setActiveId}
            />

            <p className="readout" aria-hidden="true">
              {shown ? (
                <>
                  <strong className="readout__id figures">{shown.id}</strong>
                  <span>{describe(shown)}</span>
                  <span className="readout__end">
                    {shown.closed
                      ? t.tickets.directors
                      : shownSeats?.soldOut
                        ? t.tickets.soldOut
                        : t.tickets.priceLeft(
                            euro(priceFor(shown.category, match.competition)),
                            shownSeats?.free ?? 0,
                          )}
                  </span>
                </>
              ) : (
                <span>{t.tickets.idle}</span>
              )}
            </p>

            <ul className="legend" aria-label={t.tickets.legend}>
              {categories.map((category) => (
                <li key={category}>
                  <span className={`legend__swatch legend__swatch--${category}`} />
                  <span className="figures">{euro(priceFor(category, match.competition))}</span>
                </li>
              ))}
              <li>
                <span className="legend__swatch legend__swatch--sold" />
                {t.tickets.soldOut}
              </li>
            </ul>
          </div>

          <div className="tickets__panel">
            {reserved && section ? (
              <div className="stub" role="status">
                <img className="stub__crest" src={crest} alt="" width="48" height="64" />
                <h3 className="stub__title">{t.tickets.reserved}</h3>
                <dl className="stub__facts">
                  <div>
                    <dt>{t.tickets.match}</dt>
                    <dd>{matchName}</dd>
                  </div>
                  <div>
                    <dt>{t.tickets.when}</dt>
                    <dd>{matchWhen}</dd>
                  </div>
                  <div>
                    <dt>{t.tickets.block}</dt>
                    <dd>
                      {section.id}, {describe(section)}
                    </dd>
                  </div>
                  <div>
                    <dt>{t.tickets.seats}</dt>
                    <dd>{seats.map(seatLabel).join('; ')}</dd>
                  </div>
                  <div>
                    <dt>{t.tickets.total}</dt>
                    <dd className="figures">{euro(price * seats.length)}</dd>
                  </div>
                  <div>
                    <dt>{t.tickets.reference}</dt>
                    <dd className="figures">{bookingReference(matchId, section.id, seats)}</dd>
                  </div>
                </dl>
                <p className="stub__note">{t.tickets.demo}</p>
                <button type="button" className="btn btn--line" onClick={() => chooseSection(null)}>
                  {t.tickets.again}
                </button>
              </div>
            ) : (
              <>
                <label className="field">
                  <span className="field__label">{t.tickets.block}</span>
                  <select
                    className="field__select"
                    value={sectionId ?? ''}
                    onChange={(event) => chooseSection(event.target.value || null)}
                  >
                    <option value="">{t.tickets.choose}</option>
                    {standsInOrder.map((stand) => (
                      <optgroup key={stand} label={t.tickets.stands[stand]}>
                        {sections
                          .filter((item) => item.stand === stand)
                          .map((item) => {
                            const seatsLeft = availability.get(item.id)
                            return (
                              <option key={item.id} value={item.id} disabled={seatsLeft?.soldOut}>
                                {item.id}, {t.tickets.tiers[item.ring - 1].toLowerCase()},{' '}
                                {seatsLeft?.soldOut
                                  ? t.tickets.optionSold
                                  : t.tickets.optionLeft(
                                      euro(priceFor(item.category, match.competition)),
                                      seatsLeft?.free ?? 0,
                                    )}
                              </option>
                            )
                          })}
                      </optgroup>
                    ))}
                  </select>
                </label>

                {section && sectionSeats ? (
                  <>
                    <div className="block">
                      <p className="block__id figures">{section.id}</p>
                      <p className="block__where">
                        {describe(section)}
                        <br />
                        {matchName}, {formatShortDay(match.kickoff, lang)}
                      </p>
                      <p className="block__price">
                        <span className="figures">{euro(price)}</span> {t.tickets.aSeat}
                      </p>
                    </div>

                    <SeatView section={section} />

                    <div className="best">
                      <p className="best__label" id="best-label">
                        {t.tickets.best}
                      </p>
                      <div className="best__counts" role="group" aria-labelledby="best-label">
                        {seatCounts.map((count) => (
                          <button
                            key={count}
                            type="button"
                            className="best__count figures"
                            aria-label={t.tickets.bestCount(count)}
                            onClick={() => pickBest(count)}
                          >
                            {count}
                          </button>
                        ))}
                      </div>
                      <p className="best__none" role="status">
                        {noRoomFor !== null && t.tickets.bestNone(noRoomFor)}
                      </p>
                    </div>

                    <div className="seats" role="group" aria-label={t.tickets.seatsIn(section.id)}>
                      <p className="seats__pitch">{t.tickets.pitchSide}</p>
                      <div className="seats__scroll">
                        {sectionSeats.taken.map((row, rowIndex) => (
                          <div className="seats__row" key={rowIndex}>
                            <span className="seats__label figures" aria-hidden="true">
                              {rowIndex + 1}
                            </span>
                            {row.map((taken, seatIndex) => {
                              const key = `${rowIndex}-${seatIndex}`
                              const chosen = seats.includes(key)
                              return (
                                <button
                                  key={key}
                                  type="button"
                                  className="seat"
                                  disabled={taken || (!chosen && seats.length >= MAX_SEATS)}
                                  data-taken={taken || undefined}
                                  aria-pressed={chosen}
                                  aria-label={`${seatLabel(key)}${taken ? `, ${t.tickets.taken}` : ''}`}
                                  onClick={() => toggleSeat(key)}
                                />
                              )
                            })}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="basket">
                      {seats.length === 0 ? (
                        <p className="basket__hint">{t.tickets.hint(MAX_SEATS)}</p>
                      ) : (
                        <>
                          <ul className="basket__list">
                            {seats.map((key) => (
                              <li key={key}>
                                <span>{seatLabel(key)}</span>
                                <span className="figures">{euro(price)}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="basket__total">
                            <span>{t.tickets.total}</span>
                            <span className="figures">{euro(price * seats.length)}</span>
                          </p>
                        </>
                      )}
                      <button
                        type="button"
                        className="btn btn--solid basket__go"
                        disabled={seats.length === 0}
                        onClick={() => setReserved(true)}
                      >
                        {t.tickets.reserve(seats.length)}
                      </button>
                    </div>
                  </>
                ) : (
                  <p className="tickets__empty">{t.tickets.empty(matchName)}</p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
