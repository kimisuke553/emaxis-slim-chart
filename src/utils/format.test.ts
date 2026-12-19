import { describe, expect, it } from 'vitest'
import {
  formatDate,
  formatIndex,
  formatMonthDay,
  formatPercent,
  formatYearMonth,
  formatYen,
} from './format'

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

describe('formatMonthDay', () => {
  it('月と日だけにする', () => {
    expect(formatMonthDay('2026-12-15')).toBe('12/15')
  })
})

describe('formatIndex', () => {
  it('小数第 1 位までにそろえる', () => {
    expect(formatIndex(107.234)).toBe('107.2')
    expect(formatIndex(100)).toBe('100.0')
  })
})

describe('formatPercent', () => {
  it('正の値には + を付ける', () => {
    expect(formatPercent(7.234)).toBe('+7.23%')
  })

  it('負の値には - を付ける', () => {
    expect(formatPercent(-0.781)).toBe('-0.78%')
  })

  it('0 には符号を付けない', () => {
    expect(formatPercent(0)).toBe('0.00%')
  })
})
