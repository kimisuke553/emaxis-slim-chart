// @vitest-environment node
// ↑ このファイルだけ、ブラウザのまね（jsdom）ではなく Node.js の環境でテストする。
//   api/nav.ts はサーバー（Vercel Functions）で動くコードなので、動く環境をそろえる

import { afterEach, describe, expect, it, vi } from 'vitest'
import { GET } from '../../api/nav.ts'

/** /api/nav への GET リクエストを作る */
function request(query: string): Request {
  return new Request(`https://example.com/api/nav${query}`)
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('GET /api/nav', () => {
  it('許可したファンドコードなら、取得元の CSV をキャッシュの指定つきで返す', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response('csv-body', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    const response = await GET(request('?fund=253266'))

    expect(fetchMock.mock.calls[0][0]).toBe(
      'https://www.am.mufg.jp/fund_file/setteirai/253266.csv',
    )
    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toBe(
      'text/csv; charset=Shift_JIS',
    )
    expect(response.headers.get('Cache-Control')).toBe(
      'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    )
    expect(await response.text()).toBe('csv-body')
  })

  it('fund がないときは 400 を返し、取得元を呼ばない', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const response = await GET(request(''))

    expect(response.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('許可していないファンドコードは 400 を返し、取得元を呼ばない', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const response = await GET(request('?fund=250874'))

    expect(response.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('取得元がエラーを返したら 502 を返し、キャッシュさせない', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response('error', { status: 503 })),
    )

    const response = await GET(request('?fund=253266'))

    expect(response.status).toBe(502)
    expect(response.headers.get('Cache-Control')).toBe('no-store')
  })

  it('取得元に接続できなかったら 502 を返す', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('timeout')))

    const response = await GET(request('?fund=253266'))

    expect(response.status).toBe(502)
  })
})
