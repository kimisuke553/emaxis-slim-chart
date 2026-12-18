import { describe, expect, it } from 'vitest'
import { filterByPeriod } from './filterByPeriod'

const points = [
  { date: '2023-12-14', nav: 100 },
  { date: '2023-12-15', nav: 110 },
  { date: '2025-12-15', nav: 120 },
  { date: '2026-06-15', nav: 130 },
  { date: '2026-11-13', nav: 140 },
  { date: '2026-11-16', nav: 150 },
  { date: '2026-12-15', nav: 160 },
]

/** 結果の日付だけを取り出す */
function datesOf(result: { date: string }[]): string[] {
  return result.map((point) => point.date)
}

describe('filterByPeriod', () => {
  it('1 か月: 最後の点の 1 か月前より後だけを残す', () => {
    expect(datesOf(filterByPeriod(points, '1m'))).toEqual([
      '2026-11-16',
      '2026-12-15',
    ])
  })

  it('6 か月: ちょうど 6 か月前の日を含める', () => {
    expect(datesOf(filterByPeriod(points, '6m'))[0]).toBe('2026-06-15')
  })

  it('1 年: ちょうど 1 年前の日を含める', () => {
    expect(datesOf(filterByPeriod(points, '1y'))[0]).toBe('2025-12-15')
  })

  it('3 年: 3 年前の前日は含めない', () => {
    expect(datesOf(filterByPeriod(points, '3y'))[0]).toBe('2023-12-15')
  })

  it('設定来: すべて残す', () => {
    expect(filterByPeriod(points, 'max')).toEqual(points)
  })

  it('期間より短いデータは、すべて残す', () => {
    const short = points.slice(-2)

    expect(filterByPeriod(short, '3y')).toEqual(short)
  })

  it('空の配列には空の配列を返す', () => {
    expect(filterByPeriod([], '1y')).toEqual([])
  })
})
