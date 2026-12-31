import { createContext, useContext } from 'react'
import { ar } from './ar'
import type { Dict } from './ar'
import { en } from './en'

export type Lang = 'ar' | 'en'

/** A piece of content written in both languages. */
export type Text = Record<Lang, string>

export const dictionaries: Record<Lang, Dict> = { ar, en }

export const STORAGE_KEY = 'ip-lang'

const isLang = (value: unknown): value is Lang => value === 'ar' || value === 'en'

/** ?lang= wins, so a link can be shared in either language. Then the saved choice, then Arabic. */
export function initialLang(): Lang {
  const asked = new URLSearchParams(window.location.search).get('lang')
  if (isLang(asked)) return asked
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(stored)) return stored
  } catch {
    // Storage can be blocked; Arabic it is.
  }
  return 'ar'
}

export interface LangValue {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const LangContext = createContext<LangValue>({ lang: 'ar', setLang: () => {} })

/** The current language, its interface strings, and a picker for two-language content. */
export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  return { lang, setLang, t: dictionaries[lang], say: (text: Text) => text[lang] }
}
