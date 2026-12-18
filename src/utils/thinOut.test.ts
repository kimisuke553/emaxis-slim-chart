import { describe, expect, it } from 'vitest'
import { thinOut } from './thinOut'

/** 0 から count - 1 までの連番を作る */
function range(count: number): number[] {
  return Array.from({ length: count }, (_, index) => index)
}

describe('thinOut', () => {
  it('上限以下なら、そのまま返す', () => {
    expect(thinOut(range(5), 5)).toEqual([0, 1, 2, 3, 4])
  })

  it('上限を超えたら、等間隔で間引く', () => {
    expect(thinOut(range(10), 5)).toEqual([0, 2, 4, 6, 8, 9])
  })

  it('最初と最後の要素は必ず残す', () => {
    const thinned = thinOut(range(2061), 500)

    expect(thinned[0]).toBe(0)
    expect(thinned.at(-1)).toBe(2060)
  })

  it('結果は上限 + 1 個以下になる', () => {
    expect(thinOut(range(2061), 500).length).toBeLessThanOrEqual(501)
    expect(thinOut(range(735), 500).length).toBeLessThanOrEqual(501)
  })

  it('渡した配列を書き換えない', () => {
    const items = range(10)

    thinOut(items, 5)

    expect(items).toHaveLength(10)
  })

  it('空の配列には空の配列を返す', () => {
    expect(thinOut([], 5)).toEqual([])
  })
})
