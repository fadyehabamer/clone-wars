import { formerCoaches, headCoach, portrait, staff } from '../data/people'
import { entering, useInView, useScrollVar } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Coaches.css'

export function Coaches() {
  const { t, say } = useLang()
  const photoRef = useScrollVar<HTMLDivElement>(entering)
  const [listRef, seen] = useInView<HTMLOListElement>()

  return (
    <section id="coaches" className="section coaches" aria-labelledby="coaches-title">
      <div className="wrap">
        <div className="coaches__grid">
          <div className="coach">
            <div className="coach__frame" ref={photoRef}>
              <img
                className="coach__photo"
                src={portrait(headCoach.slug)}
                alt={t.coaches.photoAlt}
                width="640"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="coaches__body">
            <h2 id="coaches-title" className="section__title">
              {t.coaches.title}
            </h2>
            <p className="coach__role">{t.coaches.role}</p>
            <p className="coach__name">{headCoach.name}</p>
            <p className="coach__note">{say(headCoach.note)}</p>

            <dl className="staff">
              {staff.map((group) => (
                <div key={group.role.en} className="staff__row">
                  <dt>{say(group.role)}</dt>
                  <dd>{group.names.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <h3 className="coaches__subtitle">{t.coaches.before}</h3>
        <ol className={seen ? 'former is-in' : 'former'} ref={listRef}>
          {formerCoaches.map((coach, index) => (
            <li key={coach.name} className="former__item" style={{ transitionDelay: `${index * 110}ms` }}>
              <p className="former__years figures">{coach.years}</p>
              <p className="former__name">{coach.name}</p>
              <p className="former__record">{say(coach.record)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
