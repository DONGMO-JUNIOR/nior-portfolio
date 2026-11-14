import { describe, expect, it, vi } from 'vitest'

import {
  convertLocalDateToUtcISOString,
  convertUtcISOStringToLocalFormatted,
  convertUtcISOStringToLocalRelative,
} from '../dateUtils'

describe('date utilities', () => {
  it('converts a local date to an ISO string', () => {
    expect(convertLocalDateToUtcISOString(new Date('2025-06-04T12:00:00'))).toMatch(/^2025-06-04T/)
  })

  it('formats a UTC date locally', () => {
    expect(convertUtcISOStringToLocalFormatted('2025-06-04T10:00:00Z')).toMatch(/Jun 4, 2025/)
  })

  it('formats relative time', () => {
    vi.setSystemTime(new Date('2025-06-06T12:00:00Z'))
    expect(convertUtcISOStringToLocalRelative('2025-06-04T12:00:00Z')).toBe('2 days ago')
    vi.useRealTimers()
  })
})
