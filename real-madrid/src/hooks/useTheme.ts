import { useEffect, useState } from 'react'

export type Theme = 'day' | 'night'

const STORAGE_KEY = 'rm-theme'

/**
 * Day or night colours. The choice is kept on <html data-theme>, which the
 * small script in index.html also sets before first paint.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'night' ? 'night' : 'day',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'night' ? '#060f33' : '#ffffff')
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // The choice still holds for this visit.
    }
  }, [theme])

  return [theme, setTheme] as const
}
