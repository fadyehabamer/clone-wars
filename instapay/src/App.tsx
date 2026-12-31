import { Banks } from './components/Banks'
import { Bills } from './components/Bills'
import { Everyday } from './components/Everyday'
import { Faq } from './components/Faq'
import { Fees } from './components/Fees'
import { Footer } from './components/Footer'
import { Get } from './components/Get'
import { Growth } from './components/Growth'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Safety } from './components/Safety'
import { Sign } from './components/Sign'
import { Split } from './components/Split'
import { Start } from './components/Start'
import { Status } from './components/Status'
import { Ways } from './components/Ways'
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
        <Ways />
        <Everyday />
        <Fees />
        <Split />
        <Bills />
        <Sign />
        <Banks />
        <Status />
        <Safety />
        <Growth />
        <Start />
        <Faq />
        <Get />
      </main>
      <Footer />
    </>
  )
}
