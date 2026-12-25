import { useState } from 'react'
import { CLUB, competitions, fixtures, laLigaTable, results } from '../data/club'
import type { Competition, Fixture, Result } from '../data/club'
import { formatClock, formatDayMonth, formatShortDay } from '../data/format'
import { useLang } from '../i18n/lang'
import './Matches.css'

type View = 'upcoming' | 'results'
type Filter = 'All' | Competition
type Outcome = 'win' | 'draw' | 'loss'

const filters: Filter[] = ['All', ...competitions]

const outcomeOf = (result: Result): Outcome =>
  result.goalsFor > result.goalsAgainst ? 'win' : result.goalsFor < result.goalsAgainst ? 'loss' : 'draw'

const scoreOf = (result: Result) =>
  result.home ? `${result.goalsFor}–${result.goalsAgainst}` : `${result.goalsAgainst}–${result.goalsFor}`

// The last five, oldest first, so the newest result sits on the right.
const form = results.slice(0, 5).reverse()

function Teams({ opponent, home }: { opponent: string; home: boolean }) {
  const { t } = useLang()
  const club = <strong className="match__club">{CLUB}</strong>
  return (
    <p className="match__teams">
      {home ? club : opponent} <span className="match__v">{t.versus}</span> {home ? opponent : club}
    </p>
  )
}

function OutcomeChip({ outcome, label }: { outcome: Outcome; label: string }) {
  const { t } = useLang()
  return (
    <span className={`match__outcome match__outcome--${outcome}`}>
      <span aria-hidden="true">{t.matches.letter[outcome]}</span>
      <span className="vh">{label}</span>
    </span>
  )
}

function FixtureRow({ fixture }: { fixture: Fixture }) {
  const { lang, t, say } = useLang()
  const home = fixture.home ? CLUB : fixture.opponent
  const away = fixture.home ? fixture.opponent : CLUB
  return (
    <li className="match">
      <time className="match__date figures" dateTime={fixture.kickoff.slice(0, 10)}>
        {formatShortDay(fixture.kickoff, lang)}
      </time>
      <div className="match__main">
        <Teams opponent={fixture.opponent} home={fixture.home} />
        <p className="match__detail">
          {fixture.competition}, {say(fixture.round)}. {fixture.venue}
        </p>
      </div>
      <p className="match__score figures">
        {fixture.timeConfirmed ? (
          formatClock(fixture.kickoff, lang)
        ) : (
          <span className="match__tbc">{t.matches.tbc}</span>
        )}
      </p>
      <a className="link match__action" href={fixture.home ? '#tickets' : '#club'}>
        {fixture.home ? t.matches.tickets : t.matches.awayTravel}
        <span className="vh"> {t.matches.forMatch(home, away)}</span>
      </a>
    </li>
  )
}

function ResultRow({ result }: { result: Result }) {
  const { lang, t, say } = useLang()
  const outcome = outcomeOf(result)
  const home = result.home ? CLUB : result.opponent
  const away = result.home ? result.opponent : CLUB

  return (
    <li className="match">
      <time className="match__date figures" dateTime={result.date}>
        {formatShortDay(result.date, lang)}
      </time>
      <div className="match__main">
        <Teams opponent={result.opponent} home={result.home} />
        <p className="match__detail">
          {result.competition}, {say(result.round)}
        </p>
      </div>
      <p className="match__score figures">
        <OutcomeChip outcome={outcome} label={`${t.matches.outcome[outcome]}, `} />
        {scoreOf(result)}
      </p>
      <a className="link match__action" href="#latest">
        {t.matches.report}
        <span className="vh"> {t.matches.onMatch(home, away)}</span>
      </a>
    </li>
  )
}

export function Matches() {
  const { lang, t } = useLang()
  const [view, setView] = useState<View>('upcoming')
  const [filter, setFilter] = useState<Filter>('All')

  const keep = (item: { competition: Competition }) => filter === 'All' || item.competition === filter
  const shownFixtures = fixtures.filter(keep)
  const shownResults = results.filter(keep)
  const empty = view === 'upcoming' ? shownFixtures.length === 0 : shownResults.length === 0

  return (
    <section id="matches" className="section matches" aria-labelledby="matches-title">
      <div className="wrap">
        <div className="section__head">
          <h2 id="matches-title" className="section__title">
            {t.matches.title}
          </h2>
          <div className="seg" role="group" aria-label={t.matches.show}>
            <button
              type="button"
              className="seg__option"
              aria-pressed={view === 'upcoming'}
              onClick={() => setView('upcoming')}
            >
              {t.matches.upcoming}
            </button>
            <button
              type="button"
              className="seg__option"
              aria-pressed={view === 'results'}
              onClick={() => setView('results')}
            >
              {t.matches.results}
            </button>
          </div>
        </div>

        <div className="matches__grid">
          <div>
            <div className="chips" role="group" aria-label={t.matches.competition}>
              {filters.map((option) => (
                <button
                  key={option}
                  type="button"
                  className="chip"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                >
                  {option === 'All' ? t.matches.all : option}
                </button>
              ))}
            </div>

            {empty ? (
              <p className="matches__empty">
                {t.matches.empty(filter === 'All' ? null : filter, view === 'upcoming')}
              </p>
            ) : (
              <ul className="matches__list" aria-live="polite">
                {view === 'upcoming'
                  ? shownFixtures.map((fixture) => <FixtureRow key={fixture.id} fixture={fixture} />)
                  : shownResults.map((result) => <ResultRow key={result.id} result={result} />)}
              </ul>
            )}
          </div>

          <aside className="standings" aria-labelledby="standings-title">
            <h3 id="standings-title" className="standings__title">
              {t.matches.table}
            </h3>
            <table className="standings__table figures">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="vh">{t.matches.position}</span>
                  </th>
                  <th scope="col" className="standings__team">
                    {t.matches.team}
                  </th>
                  <th scope="col">
                    <abbr title={t.matches.played}>{t.matches.playedShort}</abbr>
                  </th>
                  <th scope="col">
                    <abbr title={t.matches.goalDifference}>{t.matches.goalDifferenceShort}</abbr>
                  </th>
                  <th scope="col">
                    <abbr title={t.matches.points}>{t.matches.pointsShort}</abbr>
                  </th>
                </tr>
              </thead>
              <tbody>
                {laLigaTable.map((row) => (
                  <tr key={row.team} className={row.team === CLUB ? 'is-club' : undefined}>
                    <td>{row.position}</td>
                    <th scope="row" className="standings__team">
                      {row.team}
                    </th>
                    <td>{row.played}</td>
                    <td>+{row.goalDifference}</td>
                    <td className="standings__points">{row.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="form">
              <p className="form__label" id="form-label">
                {t.matches.form}
              </p>
              <ol className="form__list" aria-labelledby="form-label">
                {form.map((result) => {
                  const outcome = outcomeOf(result)
                  return (
                    <li key={result.id}>
                      <OutcomeChip
                        outcome={outcome}
                        label={t.matches.formResult(t.matches.outcome[outcome], scoreOf(result), result.opponent)}
                      />
                    </li>
                  )
                })}
              </ol>
            </div>

            <p className="standings__note">{t.matches.note(formatDayMonth('2026-12-25', lang))}</p>
            <a className="link" href="#matches">
              {t.matches.fullTables}
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
