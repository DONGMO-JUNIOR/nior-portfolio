import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  detectBrowserLocale,
  detectInitialLocale,
  getStoredLocale,
  isSupportedLocale,
} from '../index'

describe('locale selection', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('accepts supported locales and rejects other values', () => {
    expect(isSupportedLocale('en')).toBe(true)
    expect(isSupportedLocale('fr')).toBe(true)
    expect(isSupportedLocale('de')).toBe(false)
  })

  it('detects French and English regional browser languages', () => {
    vi.stubGlobal('navigator', { languages: ['fr-CM'], language: 'en-US' })
    expect(detectBrowserLocale()).toBe('fr')

    vi.stubGlobal('navigator', { languages: ['en-GB'], language: 'fr-FR' })
    expect(detectBrowserLocale()).toBe('en')
  })

  it('falls back to English for unsupported or missing browser languages', () => {
    vi.stubGlobal('navigator', { languages: ['de-DE'], language: 'es-ES' })
    expect(detectBrowserLocale()).toBe(DEFAULT_LOCALE)

    vi.stubGlobal('navigator', {})
    expect(detectBrowserLocale()).toBe(DEFAULT_LOCALE)
  })

  it('uses only valid saved preferences before browser detection', () => {
    vi.stubGlobal('navigator', { languages: ['fr-FR'], language: 'fr-FR' })
    localStorage.setItem(LOCALE_STORAGE_KEY, 'en')
    expect(getStoredLocale()).toBe('en')
    expect(detectInitialLocale()).toBe('en')

    localStorage.setItem(LOCALE_STORAGE_KEY, 'de')
    expect(getStoredLocale()).toBeNull()
    expect(detectInitialLocale()).toBe('fr')
  })
})
