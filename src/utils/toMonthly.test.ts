import { describe, expect, it } from 'vitest'
import { toMonthly } from './toMonthly'

describe('toMonthly', () => {
  it('各月の最後の点だけを残す', () => {
    const daily = [
      { date: '2026-10-29', nav: 100 },
      { date: '2026-10-30', nav: 110 },
      { date: '2026-11-02', nav: 120 },
      { date: '2026-11-30', nav: 130 },
    ]

    expect(toMonthly(daily)).toEqual([
      { date: '2026-10-30', nav: 110 },
      { date: '2026-11-30', nav: 130 },
    ])
  })

  it('最新の月は、月の途中でも最後の点を残す', () => {
    const daily = [
      { date: '2026-11-30', nav: 130 },
      { date: '2026-12-14', nav: 140 },
      { date: '2026-12-15', nav: 150 },
    ]

    expect(toMonthly(daily).at(-1)).toEqual({ date: '2026-12-15', nav: 150 })
  })

  it('年が違う同じ月は、別の月として扱う', () => {
    const daily = [
      { date: '2025-12-30', nav: 100 },
      { date: '2026-12-15', nav: 200 },
    ]

    expect(toMonthly(daily)).toHaveLength(2)
  })

  it('空の配列には空の配列を返す', () => {
    expect(toMonthly([])).toEqual([])
  })

  it('渡した配列を書き換えない', () => {
    const daily = [
      { date: '2026-10-29', nav: 100 },
      { date: '2026-10-30', nav: 110 },
    ]

    toMonthly(daily)

    expect(daily).toHaveLength(2)
  })
})
