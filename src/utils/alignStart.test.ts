import { describe, expect, it } from 'vitest'
import { FUNDS } from '../constants/funds'
import { alignStart } from './alignStart'

const [sp500, allCountry] = FUNDS

describe('alignStart', () => {
  it('いちばん遅い開始日より前の点を切り落とす', () => {
    const seriesList = [
      {
        fund: sp500,
        points: [
          { date: '2018-07-03', nav: 10038 },
          { date: '2018-10-31', nav: 10500 },
          { date: '2018-11-01', nav: 10600 },
        ],
      },
      {
        fund: allCountry,
        points: [
          { date: '2018-10-31', nav: 10000 },
          { date: '2018-11-01', nav: 10077 },
        ],
      },
    ]

    const aligned = alignStart(seriesList)

    expect(aligned[0].points.map((point) => point.date)).toEqual([
      '2018-10-31',
      '2018-11-01',
    ])
    expect(aligned[1].points).toEqual(seriesList[1].points)
  })

  it('ファンドが 1 本だけなら何も変えない', () => {
    const seriesList = [
      { fund: sp500, points: [{ date: '2018-07-03', nav: 10038 }] },
    ]

    expect(alignStart(seriesList)).toEqual(seriesList)
  })

  it('点が 1 つもないファンドは、開始日の計算から外す', () => {
    const seriesList = [
      { fund: sp500, points: [{ date: '2018-07-03', nav: 10038 }] },
      { fund: allCountry, points: [] },
    ]

    expect(alignStart(seriesList)[0].points).toHaveLength(1)
  })

  it('空の配列には空の配列を返す', () => {
    expect(alignStart([])).toEqual([])
  })
})
