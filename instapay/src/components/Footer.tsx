import logo from '../assets/logo-light.svg'
import { LINKS, credits } from '../data/content'
import { useLang } from '../i18n/lang'
import './Footer.css'

export function Footer() {
  const { t } = useLang()
  const f = t.footer

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <a href="#top" aria-label={f.top}>
            <img src={logo} alt="InstaPay" width="247" height="30" />
          </a>
          <p className="footer__links">
            <a href={LINKS.official}>{t.official}</a>
            <a href={LINKS.code}>{f.code}</a>
          </p>
        </div>
        <p>{f.disclaimer}</p>
        <p>
          {f.photos}{' '}
          <bdi dir="ltr">
            {credits.map((credit, i) => (
              <span key={credit.source}>
                <a href={credit.source}>{credit.author}</a> (<a href={credit.licenceUrl}>{credit.licence}</a>)
                {i < credits.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </bdi>
        </p>
      </div>
    </footer>
  )
}
