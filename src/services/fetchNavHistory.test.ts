import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchNavHistory } from './fetchNavHistory'

/**
 * 「基準日,基準価額」を Shift_JIS で表したバイト列。
 * テストのファイルは UTF-8 で保存されるので、Shift_JIS のデータは数値で用意する。
 */
const HEADER_IN_SHIFT_JIS = [
  0x8a, 0xee, 0x8f, 0x80, 0x93, 0xfa, 0x2c, 0x8a, 0xee, 0x8f, 0x80, 0x89, 0xbf,
  0x8a, 0x7a,
]

/** 英数字と記号だけの文字列を、バイト列にする（この範囲は Shift_JIS でも同じ値） */
function asciiBytes(text: string): number[] {
  return [...text].map((char) => char.charCodeAt(0))
}

/** Shift_JIS の CSV を本文に持つ、成功の応答を作る */
function csvResponse(): Response {
  const bytes = new Uint8Array([
    ...asciiBytes('TEST FUND\r\n'),
    ...HEADER_IN_SHIFT_JIS,
    ...asciiBytes('\r\n2026/12/14,42082,42082,,126349.68\r\n'),
    ...asciiBytes('2026/12/15,41752,41752,,125391.98\r\n'),
  ])
  return new Response(bytes, { status: 200 })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('fetchNavHistory', () => {
  it('/api/nav を呼び、Shift_JIS の CSV を読み取って返す', async () => {
    const fetchMock = vi.fn().mockResolvedValue(csvResponse())
    vi.stubGlobal('fetch', fetchMock)

    const points = await fetchNavHistory('253266')

    expect(fetchMock).toHaveBeenCalledWith('/api/nav?fund=253266', {
      signal: undefined,
    })
    expect(points).toEqual([
      { date: '2026-12-14', nav: 42082 },
      { date: '2026-12-15', nav: 41752 },
    ])
  })

  it('応答がエラーのときは、HTTP ステータスつきでエラーにする', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(null, { status: 502 })),
    )

    await expect(fetchNavHistory('253266')).rejects.toThrow(
      '基準価額を取得できませんでした（HTTP 502）',
    )
  })
})
