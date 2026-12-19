import { describe, expect, it } from 'vitest'
import { FUNDS } from '../constants/funds'
import { summarize } from './summarize'

const [sp500] = FUNDS

describe('summarize', () => {
  it('最初の点、最新の点、騰落率を返す', () => {
    const summary = summarize({
      fund: sp500,
      points: [
        { date: '2025-12-15', nav: 40000 },
        { date: '2026-06-15', nav: 38000 },
        { date: '2026-12-15', nav: 43000 },
      ],
    })

    expect(summary?.start).toEqual({ date: '2025-12-15', nav: 40000 })
    expect(summary?.latest).toEqual({ date: '2026-12-15', nav: 43000 })
    expect(summary?.changeRate).toBeCloseTo(7.5)
  })

  it('値下がりしたときは、騰落率が負になる', () => {
    const summary = summarize({
      fund: sp500,
      points: [
        { date: '2026-12-14', nav: 40000 },
        { date: '2026-12-15', nav: 39000 },
      ],
    })

    expect(summary?.changeRate).toBeCloseTo(-2.5)
  })

  it('点が 1 つだけなら、騰落率は 0 になる', () => {
    const summary = summarize({
      fund: sp500,
      points: [{ date: '2026-12-15', nav: 41752 }],
    })

    expect(summary?.changeRate).toBe(0)
  })

  it('点が 1 つもないときは null を返す', () => {
    expect(summarize({ fund: sp500, points: [] })).toBeNull()
  })
})
