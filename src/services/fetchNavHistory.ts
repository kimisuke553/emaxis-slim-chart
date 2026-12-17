import type { FundCode, NavPoint } from '../types/nav'
import { parseNavCsv } from '../utils/parseNavCsv'

/**
 * 1 本のファンドの、設定来の基準価額を取得する。
 *
 * 呼び先は自分のサーバーの /api/nav。本番では Vercel Functions（api/nav.ts）、
 * 開発時は Vite の server.proxy（vite.config.ts）が取得元に中継する。
 */
export async function fetchNavHistory(
  fundCode: FundCode,
  signal?: AbortSignal,
): Promise<NavPoint[]> {
  const response = await fetch(`/api/nav?fund=${fundCode}`, { signal })

  if (!response.ok) {
    throw new Error(`基準価額を取得できませんでした（HTTP ${response.status}）`)
  }

  // CSV は Shift_JIS なので、response.text()（UTF-8 として読む）は使えない。
  // バイト列のまま受け取り、文字コードを指定して文字列にする
  const buffer = await response.arrayBuffer()
  const csvText = new TextDecoder('shift_jis').decode(buffer)

  return parseNavCsv(csvText)
}
