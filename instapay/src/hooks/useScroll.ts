import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * True once the element has scrolled into view. Stays true, so a reveal plays once.
 * With reduced motion it is true from the start.
 */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(
    () => typeof window !== 'undefined' && (prefersReducedMotion() || !('IntersectionObserver' in window)),
  )

  useEffect(() => {
    const element = ref.current
    if (!element || seen) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true)
          observer.disconnect()
        }
      },
      // Fires when the top edge is 15% up from the bottom of the viewport.
      { rootMargin: '0px 0px -15% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [seen])

  return [ref, seen] as const
}

export type Progress = (rect: DOMRect, viewportHeight: number) => number

/** 0 as the element's top edge enters at the bottom, 1 once it has risen to 35% from the top. */
export const entering: Progress = (rect, vh) => (vh - rect.top) / (vh * 0.65)

/** 1 when the element is centred in the viewport, falling to 0 at the top and bottom edges. */
export const centred: Progress = (rect, vh) => {
  const distance = Math.abs(rect.top + rect.height / 2 - vh / 2) / (vh / 2)
  const closeness = 1 - distance
  return closeness <= 0 ? 0 : closeness * closeness * (3 - 2 * closeness)
}

/**
 * Ties a CSS custom property, --p, to scroll position. CSS does the rest.
 * Applied to the element itself, or to each descendant matching `selector`.
 * With reduced motion --p is set once to `still` and never changes.
 */
export function useScrollVar<T extends HTMLElement>(progress: Progress, selector?: string, still = 1) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const targets = selector ? Array.from(root.querySelectorAll<HTMLElement>(selector)) : [root]

    if (prefersReducedMotion()) {
      for (const target of targets) target.style.setProperty('--p', String(still))
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      for (const target of targets) {
        const value = Math.min(1, Math.max(0, progress(target.getBoundingClientRect(), vh)))
        target.style.setProperty('--p', value.toFixed(3))
      }
    }
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [progress, selector, still])

  return ref
}

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}
