/**
 * 基準価額 CSV のプロキシ（Vercel Functions）。
 *
 * ブラウザは取得元を直接呼ばず、この /api/nav?fund=253266 を呼ぶ。
 * ここでは次の 3 つだけを行い、CSV の中身には手を加えない。
 *   1. 許可したファンドコードだけを通す
 *   2. 取得元から CSV を取ってくる
 *   3. Vercel の CDN にキャッシュさせて、取得元へのアクセス回数を抑える
 *
 * このファイルは Vite のビルドとは別に Vercel がビルドするので、
 * src/ のコードを import せず、このファイルだけで完結させている。
 */

const UPSTREAM_BASE_URL = 'https://www.am.mufg.jp/fund_file/setteirai'

/** 中継を許可するファンドコード。src/constants/funds.ts と合わせる */
const ALLOWED_FUND_CODES = new Set(['253266', '253425'])

/** 取得元の応答を待つ時間の上限（ミリ秒） */
const UPSTREAM_TIMEOUT_MS = 10_000

/**
 * CDN に 1 時間キャッシュさせる。期限が切れたあとも 1 日は古い応答をすぐ返し、
 * その裏で新しい応答を取りにいく（stale-while-revalidate）。
 * max-age=0 は「ブラウザにはキャッシュさせない」という意味。
 */
const CACHE_CONTROL =
  'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'

function errorResponse(status: number, message: string): Response {
  return Response.json(
    { message },
    { status, headers: { 'Cache-Control': 'no-store' } },
  )
}

export async function GET(request: Request): Promise<Response> {
  const fundCode = new URL(request.url).searchParams.get('fund')

  if (fundCode === null || !ALLOWED_FUND_CODES.has(fundCode)) {
    return errorResponse(
      400,
      'fund には対応しているファンドコードを指定してください',
    )
  }

  let upstream: Response
  try {
    upstream = await fetch(`${UPSTREAM_BASE_URL}/${fundCode}.csv`, {
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
  } catch {
    return errorResponse(502, '取得元に接続できませんでした')
  }

  if (!upstream.ok) {
    return errorResponse(
      502,
      `取得元がエラーを返しました（HTTP ${upstream.status}）`,
    )
  }

  return new Response(upstream.body, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=Shift_JIS',
      'Cache-Control': CACHE_CONTROL,
    },
  })
}
