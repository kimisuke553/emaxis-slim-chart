import { describe, expect, it } from 'vitest'
import { shiftMonths } from './shiftMonths'

describe('shiftMonths', () => {
  it('指定した月数だけ過去にずらす', () => {
    expect(shiftMonths('2026-12-15', -1)).toBe('2026-11-15')
    expect(shiftMonths('2026-12-15', -6)).toBe('2026-06-15')
  })

  it('年をまたいでずらせる', () => {
    expect(shiftMonths('2026-01-15', -1)).toBe('2025-12-15')
    expect(shiftMonths('2026-12-15', -12)).toBe('2025-12-15')
    expect(shiftMonths('2026-12-15', -36)).toBe('2023-12-15')
  })

  it('ずらした先にその日がないときは、月の末日に丸める', () => {
    expect(shiftMonths('2026-03-31', -1)).toBe('2026-02-28')
    expect(shiftMonths('2026-12-31', -1)).toBe('2026-11-30')
  })

  it('うるう年の 2 月は 29 日に丸める', () => {
    expect(shiftMonths('2024-03-31', -1)).toBe('2024-02-29')
  })

  it('未来にもずらせる', () => {
    expect(shiftMonths('2026-11-30', 3)).toBe('2027-02-28')
  })
})
