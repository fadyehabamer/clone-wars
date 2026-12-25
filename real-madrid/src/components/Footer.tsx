import crest from '../assets/crest.svg'
import { CLUB, credits } from '../data/club'
import { portraitCredits } from '../data/portraitCredits'
import { useLang } from '../i18n/lang'
import './Footer.css'

export function Footer() {
  const { t, say } = useLang()
  const f = t.footer

  const columns = [
    {
      title: f.club,
      links: [
        { label: f.legends, href: '#legends' },
        { label: f.history, href: '#history' },
        { label: f.trophies, href: '#honours' },
        { label: f.records, href: '#records' },
        { label: 'Santiago Bernabéu', href: '#bernabeu' },
        { label: f.foundation, href: '#club' },
      ],
    },
    {
      title: f.football,
      links: [
        { label: f.firstTeam, href: '#squad' },
        { label: f.staff, href: '#coaches' },
        { label: f.women, href: '#women' },
        { label: f.academy, href: '#teams' },
        { label: f.matches, href: '#matches' },
        { label: f.eleven, href: '#eleven' },
      ],
    },
    {
      title: f.basketball,
      links: [
        { label: f.roster, href: '#basketball' },
        { label: f.schedule, href: '#basketball' },
        { label: f.tickets, href: '#tickets' },
      ],
    },
    {
      title: f.fans,
      links: [
        { label: 'Madridistas', href: '#club' },
        { label: f.supporters, href: '#club' },
        { label: f.travel, href: '#matchday' },
        { label: 'RM Play', href: '#latest' },
        { label: f.help, href: '#club' },
      ],
    },
  ]

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <a className="footer__brand" href="#top" aria-label={f.top}>
            <img className="footer__mark" src={crest} alt="" width="48" height="64" />
            <span>{CLUB}</span>
          </a>

          <nav className="footer__nav" aria-label={f.nav}>
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="footer__heading">{column.title}</h2>
                <ul className="footer__links">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="footer__base">
          <p>{f.disclaimer}</p>
          <p>
            {f.photos}{' '}
            {credits.map((credit, index) => (
              <span key={credit.source}>
                <a href={credit.source}>{say(credit.subject)}</a> {f.by} {credit.author} (
                <a href={credit.licenseUrl}>{credit.license}</a>)
                {index < credits.length - 1 ? ', ' : '. '}
              </span>
            ))}
            {f.cropped}
          </p>
        </div>

        <details className="footer__credits">
          <summary>{f.portraits(portraitCredits.length)}</summary>
          <ul>
            {portraitCredits.map((credit) => (
              <li key={credit.source}>
                <a href={credit.source}>{credit.subject}</a> {f.by} {credit.author}, {credit.license}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  )
}
