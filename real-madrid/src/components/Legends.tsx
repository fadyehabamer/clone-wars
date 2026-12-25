import { useEffect, useRef } from 'react'
import { legends, portrait } from '../data/people'
import { useLang } from '../i18n/lang'
import './Legends.css'

/* Pin only where there is room for a full card and motion is welcome. */
const PIN = '(min-width: 60rem) and (min-height: 44rem) and (prefers-reduced-motion: no-preference)'

/**
 * On large screens the section pins and vertical scrolling carries the row of
 * legends sideways, oldest to newest. Elsewhere it is a plain swipeable row.
 */
function usePinnedRail(lang: string) {
  const outer = useRef<HTMLDivElement>(null)
  const sticky = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const outerEl = outer.current
    const stickyEl = sticky.current
    const trackEl = track.current
    if (!outerEl || !stickyEl || !trackEl) return

    const query = window.matchMedia(PIN)
    let travel = 0
    let frame = 0

    const place = () => {
      frame = 0
      if (travel <= 0) return
      const pinTop = Number.parseFloat(getComputedStyle(stickyEl).top) || 0
      const moved = Math.min(travel, Math.max(0, pinTop - outerEl.getBoundingClientRect().top))
      trackEl.style.transform = `translate3d(${-moved}px, 0, 0)`
      outerEl.style.setProperty('--p', (moved / travel).toFixed(3))
    }

    const measure = () => {
      if (!query.matches) {
        travel = 0
        outerEl.removeAttribute('data-pinned')
        outerEl.style.height = ''
        trackEl.style.transform = ''
        return
      }
      outerEl.setAttribute('data-pinned', '')
      travel = Math.max(0, trackEl.scrollWidth - stickyEl.clientWidth)
      outerEl.style.height = `${stickyEl.offsetHeight + travel}px`
      place()
    }

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(place)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stickyEl)
    query.addEventListener('change', measure)
    window.addEventListener('scroll', request, { passive: true })

    return () => {
      observer.disconnect()
      query.removeEventListener('change', measure)
      window.removeEventListener('scroll', request)
      if (frame) window.cancelAnimationFrame(frame)
    }
    // Text in another language has another width, so the row is measured again.
  }, [lang])

  return { outer, sticky, track }
}

export function Legends() {
  const { lang, t, say } = useLang()
  const { outer, sticky, track } = usePinnedRail(lang)

  return (
    <section id="legends" className="legends" aria-labelledby="legends-title">
      <div className="legends__outer" ref={outer}>
        <div className="legends__sticky" ref={sticky}>
          <div className="legends__track" ref={track}>
            <div className="legends__intro">
              <h2 id="legends-title" className="section__title">
                {t.legends.title}
              </h2>
              <p className="legends__lede">{t.legends.lede}</p>
              <p className="legends__hint" aria-hidden="true">
                <span className="legends__meter" />
                {t.legends.span}
              </p>
            </div>

            <ol className="legends__cards">
              {legends.map((legend) => (
                <li key={legend.slug} className="legend-card">
                  <div className="legend-card__frame">
                    <img
                      className="legend-card__photo"
                      src={portrait(legend.slug)}
                      alt={say(legend.alt)}
                      width="480"
                      height="600"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <p className="legend-card__years figures">{legend.years}</p>
                  <h3 className="legend-card__name">{legend.name}</h3>
                  <p className="legend-card__story">{say(legend.story)}</p>
                  <p className="legend-card__stat">{say(legend.stat)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
