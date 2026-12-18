import type { NavPoint, Period } from '../types/nav'
import { shiftMonths } from './shiftMonths'

/** 表示期間ごとの、さかのぼる月数。'max'（設定来）は絞り込まないので含めない */
const MONTHS_BY_PERIOD: Record<Exclude<Period, 'max'>, number> = {
  '1m': 1,
  '6m': 6,
  '1y': 12,
  '3y': 36,
}

/**
 * 表示期間で絞り込む。最後の点の日付から、期間の月数だけさかのぼった日以降を残す。
 *
 * 「今日」ではなく「最後の点の日付」を基準にするのは、
 * 今日の日付に結果が左右されず、テストしやすい純粋な関数にするため。
 * 入力は日付の古い順に並んでいる前提。
 */
export function filterByPeriod(points: NavPoint[], period: Period): NavPoint[] {
  const last = points.at(-1)

  if (period === 'max' || last === undefined) return points

  const from = shiftMonths(last.date, -MONTHS_BY_PERIOD[period])

  // 'YYYY-MM-DD' の文字列は、文字列のまま比べても日付の前後と一致する
  return points.filter((point) => point.date >= from)
}
