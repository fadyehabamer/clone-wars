import { useEffect, useState } from 'react'
import crest from '../assets/crest.svg'
import { CLUB } from '../data/club'
import { useTheme } from '../hooks/useTheme'
import { useLang } from '../i18n/lang'
import type { Lang } from '../i18n/lang'
import './Header.css'

export function Header() {
  const { lang, setLang, t } = useLang()
  const [theme, setTheme] = useTheme()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const other: Lang = lang === 'en' ? 'es' : 'en'
  const night = theme === 'night'

  const links = [
    { label: t.header.matches, href: '#matches' },
    { label: t.header.tickets, href: '#tickets' },
    { label: t.header.news, href: '#latest' },
    { label: t.header.squad, href: '#squad' },
    { label: t.header.legends, href: '#legends' },
    { label: t.header.tour, href: '#bernabeu' },
  ]

  return (
    <header className="header">
      <div className="wrap header__bar">
        <a className="brand" href="#top" aria-label={t.header.home} onClick={close}>
          <img className="brand__mark" src={crest} alt="" width="26" height="35" />
          <span className="brand__name">{CLUB}</span>
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? t.header.close : t.header.menu}
        </button>

        <nav id="site-nav" className={open ? 'nav nav--open' : 'nav'} aria-label={t.header.nav}>
          <ul className="nav__list">
            {links.map((link) => (
              <li key={link.href}>
                <a className="nav__link" href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav__aside">
            <button type="button" className="nav__lang" lang={other} onClick={() => setLang(other)}>
              {t.header.otherLang}
            </button>
            <button
              type="button"
              className="btn btn--line btn--small"
              aria-label={night ? t.header.toDay : t.header.toNight}
              onClick={() => setTheme(night ? 'day' : 'night')}
            >
              {night ? t.header.day : t.header.night}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
