import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { ways } from '../data/content'
import { useLang } from '../i18n/lang'
import { Chevrons } from './Chevrons'
import './Ways.css'

export function Ways() {
  const { t, say } = useLang()
  const [index, setIndex] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const way = ways[index]

  const onKeyDown = (event: KeyboardEvent) => {
    const last = ways.length - 1
    const next = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setIndex(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="section ways" id="ways">
      <div className="wrap">
        <div className="head">
          <h2>{t.ways.title}</h2>
          <p>{t.ways.lede}</p>
        </div>
        <div className="ways__grid">
          <div
            className="ways__tabs"
            role="tablist"
            aria-orientation="vertical"
            aria-label={t.ways.title}
            onKeyDown={onKeyDown}
          >
            {ways.map((item, i) => (
              <button
                key={item.id}
                ref={(node) => {
                  tabs.current[i] = node
                }}
                type="button"
                role="tab"
                id={`way-${item.id}`}
                aria-selected={i === index}
                aria-controls="way-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => setIndex(i)}
              >
                <Chevrons />
                <span>{say(item.name)}</span>
              </button>
            ))}
          </div>
          <div className="ways__panel" role="tabpanel" id="way-panel" aria-labelledby={`way-${way.id}`}>
            <p className="ways__sample" key={way.id}>
              <bdi dir="ltr">{way.sample}</bdi>
            </p>
            <h3>{t.ways.need}</h3>
            <p>{say(way.need)}</p>
            <h3>{t.ways.steps}</h3>
            <ol>
              {way.steps.map((step) => (
                <li key={step.en}>{say(step)}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
