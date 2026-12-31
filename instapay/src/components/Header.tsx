import { useState } from 'react'
import logo from '../assets/logo.svg'
import { LINKS } from '../data/content'
import { useLang } from '../i18n/lang'
import './Header.css'

export function Header() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)

  const links = [
    ['#ways', t.nav.ways],
    ['#fees', t.nav.fees],
    ['#banks', t.nav.banks],
    ['#safety', t.nav.safety],
    ['#faq', t.nav.faq],
  ]

  return (
    <>
      <p className="strip">
        {t.strip} <a href={LINKS.official}>{t.official}</a>
      </p>
      <header className="header">
        <div className="header__row wrap">
          <a className="header__logo" href="#top">
            <img src={logo} alt="InstaPay" width="181" height="22" />
          </a>
          <nav className="header__nav" id="nav" data-open={open} aria-label={t.menu}>
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="header__lang"
            lang={lang === 'ar' ? 'en' : 'ar'}
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          >
            {t.other}
          </button>
          <a className="btn btn--small header__get" href="#get">
            {t.getApp}
          </a>
          <button
            type="button"
            className="header__menu"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            {t.menu}
          </button>
        </div>
      </header>
    </>
  )
}
