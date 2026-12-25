import { formatFullDate } from '../data/format'
import { ground } from '../data/records'
import { useLang } from '../i18n/lang'
import './Matchday.css'

export function Matchday() {
  const { lang, t } = useLang()
  const count = new Intl.NumberFormat(t.locale)

  return (
    <section id="matchday" className="section matchday" aria-labelledby="matchday-title">
      <div className="wrap matchday__grid">
        <div>
          <h2 id="matchday-title" className="section__title">
            {t.matchday.title}
          </h2>

          <dl className="routes">
            <div className="route">
              <dt>{t.matchday.metro}</dt>
              <dd>{t.matchday.metroText(ground.metroLine, ground.metroStation)}</dd>
            </div>
            <div className="route">
              <dt>{t.matchday.bus}</dt>
              <dd>
                {t.matchday.busText}
                <span className="route__lines">
                  {ground.buses.map((line) => (
                    <span key={line} className="route__line figures">
                      {line}
                    </span>
                  ))}
                </span>
              </dd>
            </div>
            <div className="route">
              <dt>{t.matchday.train}</dt>
              <dd>{t.matchday.trainText}</dd>
            </div>
            <div className="route">
              <dt>{t.matchday.address}</dt>
              <dd>{ground.address}</dd>
            </div>
          </dl>

          <p className="matchday__check">{t.matchday.check}</p>
        </div>

        <div className="ground">
          <h3 className="ground__title">{t.matchday.figures}</h3>
          <dl className="ground__facts">
            <div className="ground__lead">
              <dt>{t.matchday.capacity}</dt>
              <dd className="figures">{count.format(ground.capacity)}</dd>
            </div>
            <div>
              <dt>{t.matchday.opened}</dt>
              <dd>{formatFullDate(ground.opened, lang)}</dd>
            </div>
            <div>
              <dt>{t.matchday.pitch}</dt>
              <dd>{ground.pitch}</dd>
            </div>
            <div>
              <dt>{t.matchday.roof}</dt>
              <dd>{t.matchday.roofValue}</dd>
            </div>
            <div>
              <dt>{t.matchday.record}</dt>
              <dd>
                {t.matchday.recordValue(
                  count.format(ground.recordCrowd),
                  ground.recordOpponent,
                  formatFullDate(ground.recordDate, lang),
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
