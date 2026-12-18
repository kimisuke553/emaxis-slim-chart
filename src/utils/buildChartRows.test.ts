import { describe, expect, it } from 'vitest'
import { FUNDS } from '../constants/funds'
import { buildChartRows } from './buildChartRows'

const [sp500, allCountry] = FUNDS

describe('buildChartRows', () => {
  it('同じ日付の値を 1 行にまとめる', () => {
    const rows = buildChartRows([
      {
        fund: sp500,
        points: [
          { date: '2026-12-14', nav: 42082 },
          { date: '2026-12-15', nav: 41752 },
        ],
      },
      {
        fund: allCountry,
        points: [
          { date: '2026-12-14', nav: 35662 },
          { date: '2026-12-15', nav: 35476 },
        ],
      },
    ])

    expect(rows).toEqual([
      { date: '2026-12-14', '253266': 42082, '253425': 35662 },
      { date: '2026-12-15', '253266': 41752, '253425': 35476 },
    ])
  })

  it('片方にしかない日付は、その行にもう片方の値を入れない', () => {
    const rows = buildChartRows([
      { fund: sp500, points: [{ date: '2026-12-15', nav: 41752 }] },
      {
        fund: allCountry,
        points: [
          { date: '2026-12-14', nav: 35662 },
          { date: '2026-12-15', nav: 35476 },
        ],
      },
    ])

    expect(rows).toEqual([
      { date: '2026-12-14', '253425': 35662 },
      { date: '2026-12-15', '253266': 41752, '253425': 35476 },
    ])
  })

  it('空の配列には空の配列を返す', () => {
    expect(buildChartRows([])).toEqual([])
  })
})
