import { describe, expect, it } from 'vitest'
import en from '../locales/en.json'
import fr from '../locales/fr.json'

const flattenKeys = (node: unknown, prefix = ''): string[] => {
  if (node && typeof node === 'object' && !Array.isArray(node)) {
    return Object.entries(node as Record<string, unknown>).flatMap(([key, value]) =>
      flattenKeys(value, prefix ? `${prefix}.${key}` : key),
    )
  }
  return [prefix]
}

describe('locale files', () => {
  it('expose identical key structures in fr and en (guidelines §1.8)', () => {
    const frKeys = new Set(flattenKeys(fr))
    const enKeys = new Set(flattenKeys(en))

    expect([...frKeys].filter((key) => !enKeys.has(key))).toEqual([])
    expect([...enKeys].filter((key) => !frKeys.has(key))).toEqual([])
  })
})
