import { teams } from '../data/club'
import { centred, useScrollVar } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Teams.css'

export function Teams() {
  const { t, say } = useLang()
  const listRef = useScrollVar<HTMLUListElement>(centred, '.team', 0)

  return (
    <section id="teams" className="section teams" aria-labelledby="teams-title">
      <div className="wrap">
        <h2 id="teams-title" className="vh">
          {t.teams.title}
        </h2>
        <ul className="teams__list" ref={listRef}>
          {teams.map((team) => (
            <li key={team.id}>
              <a className="team" href={team.href}>
                <span className="team__name">{say(team.name)}</span>
                <span className="team__side">
                  <span className="team__detail">{say(team.detail)}</span>
                  <span className="team__action">{say(team.action)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
