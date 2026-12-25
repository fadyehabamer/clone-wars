import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { LangContext, STORAGE_KEY, dictionaries, initialLang } from './lang'
import type { Lang } from './lang'

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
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
