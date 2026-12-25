import { Basketball } from './components/Basketball'
import { Clasico } from './components/Clasico'
import { Club } from './components/Club'
import { Coaches } from './components/Coaches'
import { Eleven } from './components/Eleven'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { History } from './components/History'
import { Honours } from './components/Honours'
import { Legends } from './components/Legends'
import { Matchday } from './components/Matchday'
import { Matches } from './components/Matches'
import { News } from './components/News'
import { Records } from './components/Records'
import { Squad } from './components/Squad'
import { Stadium } from './components/Stadium'
import { Teams } from './components/Teams'
import { Tickets } from './components/Tickets'
import { Women } from './components/Women'
import { useLang } from './i18n/lang'

export default function App() {
  const { t } = useLang()

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Matches />
        <Tickets />
        <News />
        <Squad />
        <Eleven />
        <Coaches />
        <Teams />
        <Women />
        <Basketball />
        <History />
        <Legends />
        <Records />
        <Clasico />
        <Honours />
        <Stadium />
        <Matchday />
        <Club />
      </main>
      <Footer />
    </>
  )
}
