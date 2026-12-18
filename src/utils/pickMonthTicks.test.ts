import { describe, expect, it } from 'vitest'
import { pickMonthTicks } from './pickMonthTicks'

/** from 年 fromMonth 月から count か月分、各月 2 日ずつの日付を作る */
function buildDates(fromYear: number, fromMonth: number, count: number) {
  const dates: string[] = []
  for (let index = 0; index < count; index++) {
    const total = fromYear * 12 + (fromMonth - 1) + index
    const year = Math.floor(total / 12)
    const month = String((total % 12) + 1).padStart(2, '0')
    dates.push(`${year}-${month}-10`, `${year}-${month}-20`)
  }
  return dates
}

describe('pickMonthTicks', () => {
  it('月数が上限以下なら、各月の最初の日付を返す', () => {
    expect(pickMonthTicks(buildDates(2026, 10, 3), 12)).toEqual([
      '2026-10-10',
      '2026-11-10',
      '2026-12-10',
    ])
  })

  it('月数が上限を超えたら、きりのよい間隔で間引く', () => {
    // 13 か月 → 2 か月ごと（奇数月）
    expect(pickMonthTicks(buildDates(2025, 12, 13), 12)).toEqual([
      '2026-01-10',
      '2026-03-10',
      '2026-05-10',
      '2026-07-10',
      '2026-09-10',
      '2026-11-10',
    ])
  })

  it('長い期間では、毎年 1 月だけを残す', () => {
    // 98 か月（2018 年 11 月〜2026 年 12 月）→ 12 か月ごと
    expect(pickMonthTicks(buildDates(2018, 11, 98), 12)).toEqual([
      '2019-01-10',
      '2020-01-10',
      '2021-01-10',
      '2022-01-10',
      '2023-01-10',
      '2024-01-10',
      '2025-01-10',
      '2026-01-10',
    ])
  })

  it('空の配列には空の配列を返す', () => {
    expect(pickMonthTicks([], 12)).toEqual([])
  })
})
