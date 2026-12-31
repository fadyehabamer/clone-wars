import { steps } from '../data/content'
import { useLang } from '../i18n/lang'
import './Start.css'

export function Start() {
  const { t, say } = useLang()

  return (
    <section className="section start" id="start">
      <div className="wrap">
        <div className="head">
          <h2>{t.start.title}</h2>
        </div>
        <ol className="start__steps">
          {steps.map((step, i) => (
            <li key={step.title.en}>
              <span className="start__number" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{say(step.title)}</h3>
              <p>{say(step.body)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
