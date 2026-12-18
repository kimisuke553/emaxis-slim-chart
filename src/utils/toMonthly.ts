import type { NavPoint } from '../types/nav'

/**
 * 日別の並びを月別に変換する。各月の最後の点（最終営業日の基準価額）だけを残す。
 *
 * 最新の月は、月の途中でも「いま時点の最後の点」が残る。
 * 入力は日付の古い順に並んでいる前提。
 */
export function toMonthly(points: NavPoint[]): NavPoint[] {
  const monthly: NavPoint[] = []

  for (const point of points) {
    const last = monthly.at(-1)

    // 'YYYY-MM-DD' の先頭 7 文字（'YYYY-MM'）が同じなら、同じ月
    if (
      last !== undefined &&
      last.date.slice(0, 7) === point.date.slice(0, 7)
    ) {
      monthly[monthly.length - 1] = point
    } else {
      monthly.push(point)
    }
  }

  return monthly
}
