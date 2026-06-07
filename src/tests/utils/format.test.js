import { describe, it, expect } from 'vitest'
import { formatCurrency, formatDate, truncate } from '@/utils/format'

describe('format utils', () => {
  it('formats currency as IDR', () => {
    const result = formatCurrency(150000)
    expect(result).toContain('150')
    expect(result.replace(/\s/g, '')).toMatch(/Rp/)
  })

  it('handles invalid currency input', () => {
    expect(formatCurrency('abc')).toContain('0')
    expect(formatCurrency(null)).toContain('0')
  })

  it('formats a valid date', () => {
    expect(formatDate('2026-01-15T10:30:00Z')).not.toBe('-')
  })

  it('returns dash for empty/invalid dates', () => {
    expect(formatDate('')).toBe('-')
    expect(formatDate('not-a-date')).toBe('-')
  })

  it('truncates long text', () => {
    expect(truncate('hello world', 5)).toBe('hello…')
    expect(truncate('short', 10)).toBe('short')
    expect(truncate('')).toBe('')
  })
})
