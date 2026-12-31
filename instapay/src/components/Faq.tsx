import { questions } from '../data/content'
import { useLang } from '../i18n/lang'
import './Faq.css'

export function Faq() {
  const { t, say } = useLang()

  return (
    <section className="section faq" id="faq">
      <div className="wrap faq__grid">
        <div className="head">
          <h2>{t.faq.title}</h2>
        </div>
        <div>
          {questions.map((item) => (
            <details key={item.q.en}>
              <summary>{say(item.q)}</summary>
              <p>{say(item.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
