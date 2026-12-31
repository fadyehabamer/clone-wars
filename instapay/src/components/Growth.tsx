import type { CSSProperties } from 'react'
import { useInView } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Growth.css'

const MILLIONS = 24
const BEFORE = 16

export function Growth() {
  const { t } = useLang()
  const g = t.growth
  const [ref, seen] = useInView<HTMLDivElement>()

  return (
    <section className="section growth" id="growth">
      <div className="wrap">
        <div className="head">
          <h2>{g.title}</h2>
          <p>{g.lede}</p>
        </div>
        <div className="growth__marks" ref={ref} data-seen={seen} aria-hidden="true">
          {Array.from({ length: MILLIONS }, (_, i) => (
            <svg key={i} viewBox="0 0 102 122" data-new={i >= BEFORE} style={{ '--i': i } as CSSProperties}>
              <path d="M36 0H68L102 59L32 122H0L70 59Z" />
            </svg>
          ))}
        </div>
        <ul className="growth__key">
          <li>{g.before}</li>
          <li>{g.after}</li>
        </ul>
        <p className="growth__volume">{g.volume}</p>
        <p className="note">{g.source}</p>
      </div>
    </section>
  )
}
