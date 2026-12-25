import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'

const PROBE = 100

/**
 * Sizes the two hero lines like scarf lettering.
 * The home name is scaled until it spans the full width of the box. The away name
 * takes the same size, shrinking only if it would pass `awayShare` of the width.
 * Results are written to --fs-home and --fs-away on the box.
 *
 * The box may set --home-trim: the home name's outer side bearings in em. They are
 * left out of the fit so the letterforms themselves reach both edges.
 */
export function useFitLines(
  box: RefObject<HTMLElement | null>,
  home: RefObject<HTMLElement | null>,
  away: RefObject<HTMLElement | null>,
  awayShare = 0.6,
) {
  useLayoutEffect(() => {
    const boxEl = box.current
    const homeEl = home.current
    const awayEl = away.current
    if (!boxEl || !homeEl || !awayEl) return

    let lastWidth = -1

    const fit = (force = false) => {
      const width = boxEl.clientWidth
      if (width === 0 || (!force && width === lastWidth)) return
      lastWidth = width

      boxEl.style.setProperty('--fs-home', `${PROBE}px`)
      boxEl.style.setProperty('--fs-away', `${PROBE}px`)
      const homeWidth = homeEl.getBoundingClientRect().width
      const awayWidth = awayEl.getBoundingClientRect().width
      if (homeWidth === 0 || awayWidth === 0) return

      const trim = Number.parseFloat(getComputedStyle(boxEl).getPropertyValue('--home-trim')) || 0
      const homeSize = width / (homeWidth / PROBE - trim)
      const awaySize = Math.min(homeSize, ((width * awayShare) / awayWidth) * PROBE)
      boxEl.style.setProperty('--fs-home', `${homeSize.toFixed(2)}px`)
      boxEl.style.setProperty('--fs-away', `${awaySize.toFixed(2)}px`)
    }

    fit(true)
    const observer = new ResizeObserver(() => fit())
    observer.observe(boxEl)

    // The webfont swaps in after first paint, which changes every glyph width.
    const refit = () => fit(true)
    document.fonts.addEventListener('loadingdone', refit)
    let cancelled = false
    document.fonts.ready.then(() => {
      if (!cancelled) refit()
    })

    return () => {
      cancelled = true
      document.fonts.removeEventListener('loadingdone', refit)
      observer.disconnect()
    }
  }, [box, home, away, awayShare])
}
