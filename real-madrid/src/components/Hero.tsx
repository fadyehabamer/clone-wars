import { useRef } from 'react'
import { CLUB, fixtures, photoSets, photos } from '../data/club'
import { formatClock, formatLongDay } from '../data/format'
import { useCountdown } from '../hooks/useCountdown'
import { useFitLines } from '../hooks/useFitLines'
import { useLang } from '../i18n/lang'
import { Bands } from './Bands'
import type { Strip } from './Bands'
import './Hero.css'

const strips: Strip[] = [
  { top: 0, height: 22, left: 0, right: 16 },
  { top: 26, height: 22, left: 9, right: 0 },
  { top: 52, height: 22, left: 0, right: 5 },
  { top: 78, height: 22, left: 20, right: 0 },
]

const pad = (value: number) => String(value).padStart(2, '0')

// Picked once per page load: the next match still to be played.
const loadedAt = Date.now()
const match =
  fixtures.find((fixture) => Date.parse(fixture.kickoff) > loadedAt) ??
  fixtures[fixtures.length - 1]

export function Hero() {
  const { lang, t, say } = useLang()
  const box = useRef<HTMLDivElement>(null)
  const home = useRef<HTMLSpanElement>(null)
  const away = useRef<HTMLSpanElement>(null)
  useFitLines(box, home, away)

  const countdown = useCountdown(match.kickoff)
  const first = match.home ? CLUB : match.opponent
  const second = match.home ? match.opponent : CLUB
  const units = t.hero.units

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero__box" ref={box}>
          <h1 id="hero-title" className="hero__line hero__line--home">
            <span className="vh">{t.hero.nextMatch(first, second)}</span>
            <span ref={home} aria-hidden="true">
              {CLUB}
            </span>
          </h1>

          <div className="hero__row">
            <p className="hero__line hero__line--away" aria-hidden="true">
              <span ref={away}>{match.opponent}</span>
            </p>

            <div className="hero__meta">
              <div className="hero__meta-grid">
                <div className="hero__facts">
                  <p className="hero__when">
                    <time dateTime={match.kickoff}>
                      {formatLongDay(match.kickoff, lang)}
                      {match.timeConfirmed && `, ${formatClock(match.kickoff, lang)}`}
                    </time>
                  </p>
                  <p className="hero__where">
                    {match.competition}, {say(match.round)}
                    <br />
                    {match.home ? t.hero.atHome : t.hero.away}, {match.venue}
                  </p>
                  {countdown && match.timeConfirmed && (
                    <p className="hero__countdown">
                      <span className="vh">{t.hero.kickoffInWords(countdown.days, countdown.hours)}</span>
                      <span aria-hidden="true">
                        {t.hero.kickoffIn}{' '}
                        <span className="figures hero__clock">
                          {countdown.days}
                          {units.days} {pad(countdown.hours)}
                          {units.hours} {pad(countdown.minutes)}
                          {units.minutes} {pad(countdown.seconds)}
                          {units.seconds}
                        </span>
                      </span>
                    </p>
                  )}
                </div>

                <div className="hero__actions">
                  <a className="btn btn--solid" href={match.home ? '#tickets' : '#club'}>
                    {match.home ? t.hero.buy : t.hero.travel}
                  </a>
                  <a className="btn btn--line" href="#matches">
                    {t.hero.all}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <figure className="hero__photo">
          <Bands
            open
            priority
            src={photos.tifo}
            srcSet={photoSets.tifo}
            sizes="(min-width: 90rem) 84rem, 94vw"
            alt={t.hero.photoAlt}
            strips={strips}
          />
          <figcaption className="hero__caption">
            <span>{t.hero.caption}</span>
            <span>
              {t.photoBy}{' '}
              <a
                className="hero__credit"
                href="https://commons.wikimedia.org/wiki/File:Estadio_Santiago_Bernab%C3%A9u_Madrid.jpg"
              >
                Zoser
              </a>
              , CC BY 4.0
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
