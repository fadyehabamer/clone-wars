import type { Lang } from '../i18n/lang'

const MADRID = 'Europe/Madrid'
const LOCALE: Record<Lang, string> = { en: 'en-GB', es: 'es-ES' }

function formatters(lang: Lang) {
  const locale = LOCALE[lang]
  return {
    shortDay: new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: MADRID }),
    longDay: new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: MADRID }),
    dayMonth: new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: MADRID }),
    fullDate: new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: MADRID }),
    clock: new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: MADRID }),
  }
}

const byLang: Record<Lang, ReturnType<typeof formatters>> = { en: formatters('en'), es: formatters('es') }

/** Drops the commas and full stops some locales add, and starts with a capital. */
const tidy = (text: string) => {
  const plain = text.replace(/[,.]/g, '')
  return plain.charAt(0).toUpperCase() + plain.slice(1)
}

/** Date-only strings are pinned to midday so the day never shifts with the time zone. */
const at = (iso: string) => new Date(iso.length === 10 ? `${iso}T12:00:00+01:00` : iso)

/** "Sun 3 Jan", "Dom 3 ene" */
export const formatShortDay = (iso: string, lang: Lang) => tidy(byLang[lang].shortDay.format(at(iso)))

/** "Sunday 3 January", "Domingo 3 de enero" */
export const formatLongDay = (iso: string, lang: Lang) => tidy(byLang[lang].longDay.format(at(iso)))

/** "20 Dec", "20 dic" */
export const formatDayMonth = (iso: string, lang: Lang) => byLang[lang].dayMonth.format(at(iso)).replace(/[,.]/g, '')

/** "11 May 1992", "11 de mayo de 1992" */
export const formatFullDate = (iso: string, lang: Lang) => byLang[lang].fullDate.format(at(iso))

/** "16:15", Madrid time */
export const formatClock = (iso: string, lang: Lang) => byLang[lang].clock.format(at(iso))

/** Whole years between a birth date and today. */
export function ageOn(born: string, today = new Date()) {
  const [year, month, day] = born.split('-').map(Number)
  const hadBirthday =
    today.getMonth() + 1 > month || (today.getMonth() + 1 === month && today.getDate() >= day)
  return today.getFullYear() - year - (hadBirthday ? 0 : 1)
}
