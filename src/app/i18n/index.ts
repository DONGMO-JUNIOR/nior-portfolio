import dayjs from 'dayjs'
import 'dayjs/locale/en'
import 'dayjs/locale/fr'
import { createI18n } from 'vue-i18n'

import en from './locales/en.json'
import fr from './locales/fr.json'

export const SUPPORTED_LOCALES = ['en', 'fr'] as const
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: SupportedLocale = 'en'
export const LOCALE_STORAGE_KEY = 'nior.locale'

export type MessageSchema = typeof en

export const isSupportedLocale = (value: unknown): value is SupportedLocale =>
  typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value)

export const matchSupportedLocale = (tag: string | null | undefined): SupportedLocale | null => {
  if (!tag) return null
  const normalized = tag.trim().toLowerCase()
  if (!normalized) return null

  const base = normalized.split(/[-_]/)[0]
  if (isSupportedLocale(base)) return base
  return null
}

export const getStoredLocale = (): SupportedLocale | null => {
  if (typeof localStorage === 'undefined') return null
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY)
    return isSupportedLocale(stored) ? stored : null
  } catch {
    return null
  }
}

export const detectBrowserLocale = (): SupportedLocale => {
  if (typeof navigator === 'undefined') return DEFAULT_LOCALE

  const candidates: string[] = []
  if (Array.isArray(navigator.languages)) {
    candidates.push(...navigator.languages)
  }
  if (typeof navigator.language === 'string') {
    candidates.push(navigator.language)
  }

  for (const tag of candidates) {
    const matched = matchSupportedLocale(tag)
    if (matched) return matched
  }

  return DEFAULT_LOCALE
}

export const detectInitialLocale = (): SupportedLocale => getStoredLocale() ?? detectBrowserLocale()

export const persistLocale = (locale: SupportedLocale): void => {
  if (typeof localStorage === 'undefined' || !isSupportedLocale(locale)) return
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

export const syncDocumentLocale = (locale: SupportedLocale): void => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale
  }
  dayjs.locale(locale)
}

const initialLocale = detectInitialLocale()

export const i18n = createI18n<[MessageSchema], SupportedLocale>({
  legacy: false,
  globalInjection: true,
  locale: initialLocale,
  fallbackLocale: DEFAULT_LOCALE,
  messages: {
    en,
    fr,
  },
})

syncDocumentLocale(initialLocale)

export const setLocale = (locale: SupportedLocale): void => {
  if (!isSupportedLocale(locale)) return
  const globalLocale = i18n.global.locale as unknown as { value: SupportedLocale }
  globalLocale.value = locale
  persistLocale(locale)
  syncDocumentLocale(locale)
}
