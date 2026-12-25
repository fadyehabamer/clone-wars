import { createContext, useContext } from 'react'
import { en } from './en'
import type { Dict } from './en'
import { es } from './es'

export type Lang = 'en' | 'es'

/** A piece of content written in both languages. */
export type Text = Record<Lang, string>

export const dictionaries: Record<Lang, Dict> = { en, es }

export const STORAGE_KEY = 'rm-lang'

export function initialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'es') return stored
  } catch {
    // Storage can be blocked; fall through to the browser language.
  }
  return typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export interface LangValue {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const LangContext = createContext<LangValue>({ lang: 'en', setLang: () => {} })

/** The current language, its interface strings, and a picker for two-language content. */
export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  return {
    lang,
    setLang,
    t: dictionaries[lang],
    say: (text: Text) => text[lang],
  }
}
