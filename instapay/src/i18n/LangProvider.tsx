import { useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { LangContext, STORAGE_KEY, dictionaries, initialLang } from './lang'
import type { Lang } from './lang'

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  // Before paint, so the page never shows one language in the other's direction.
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = dictionaries[lang].title
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // The choice still holds for this visit.
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
