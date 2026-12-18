import { describe, expect, it } from 'vitest'
import { formatDate, formatYearMonth, formatYen } from './format'

describe('formatDate', () => {
  it('区切りをスラッシュにする', () => {
    expect(formatDate('2026-12-15')).toBe('2026/12/15')
  })
})

describe('formatYearMonth', () => {
  it('年と月だけにする', () => {
    expect(formatYearMonth('2026-12-15')).toBe('2026/12')
  })
})

describe('formatYen', () => {
  it('3 桁ごとに区切り、円を付ける', () => {
    expect(formatYen(41752)).toBe('41,752円')
  })
})
