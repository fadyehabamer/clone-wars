import { useState } from 'react'
import { messages } from '../data/content'
import { useLang } from '../i18n/lang'
import './Safety.css'

export function Safety() {
  const { t, say } = useLang()
  const s = t.safety
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])

  const over = index >= messages.length
  const message = messages[Math.min(index, messages.length - 1)]
  const answered = answers.length > index
  const right = answers[index] === message.scam
  const score = answers.filter((answer, i) => answer === messages[i].scam).length

  return (
    <section className="section safety" id="safety">
      <div className="wrap safety__grid">
        <div className="head">
          <h2>{s.title}</h2>
          <p>{s.lede}</p>
          <p className="safety__rule">{s.rule}</p>
        </div>

        {over ? (
          <div className="safety__card" role="status">
            <p className="safety__score">{s.score(score, messages.length)}</p>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setIndex(0)
                setAnswers([])
              }}
            >
              {s.restart}
            </button>
          </div>
        ) : (
          <div className="safety__card">
            <p className="safety__of">{s.of(index + 1, messages.length)}</p>
            <div className="bubble" key={index}>
              <p className="bubble__from">{say(message.from)}</p>
              <p>{say(message.body)}</p>
            </div>
            {!answered && (
              <div className="safety__choices">
                <button type="button" className="btn btn--plain" onClick={() => setAnswers([...answers, false])}>
                  {s.fine}
                </button>
                <button type="button" className="btn" onClick={() => setAnswers([...answers, true])}>
                  {s.scam}
                </button>
              </div>
            )}
            <div role="status">
              {answered && (
                <p className="safety__why" data-right={right}>
                  <strong>{right ? s.right : s.wrong}</strong> {say(message.why)}
                </p>
              )}
            </div>
            {answered && (
              <button type="button" className="btn" onClick={() => setIndex(index + 1)}>
                {index === messages.length - 1 ? s.finish : s.next}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
