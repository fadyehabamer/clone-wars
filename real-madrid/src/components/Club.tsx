import { useLang } from '../i18n/lang'
import './Club.css'

const bands = [
  { id: 'tickets', tone: 'tinta', href: '#tickets' },
  { id: 'members', tone: 'morado', href: '#club' },
  { id: 'store', tone: 'niebla', href: '#club' },
] as const

export function Club() {
  const { t } = useLang()

  return (
    <section id="club" className="section club" aria-labelledby="club-title">
      <div className="wrap">
        <h2 id="club-title" className="vh">
          {t.bands.title}
        </h2>
        <ul className="club__bands">
          {bands.map((band) => {
            const copy = t.bands[band.id]
            return (
              <li key={band.id} className="club__slot">
                <a className={`band band--${band.tone}`} href={band.href}>
                  <span className="band__copy">
                    <span className="band__title">{copy.title}</span>
                    <span className="band__text">{copy.text}</span>
                  </span>
                  <span className="band__action">{copy.action}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
