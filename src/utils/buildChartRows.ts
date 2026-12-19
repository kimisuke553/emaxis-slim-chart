import type { ChartRow, DisplayMode, FundSeries } from '../types/nav'

/**
 * ファンドごとの並びを、Recharts に渡す「日付ごとの行」にまとめる。
 *
 *   [{ fund: A, points: [{ date: '2026-12-14', nav: 100 }] }, { fund: B, ... }]
 *     → [{ date: '2026-12-14', '253266': 100, '253425': 200 }]
 *
 * mode が 'indexed' のときは、各ファンドの最初の点を 100 とした指数に変換する。
 * 基準価額の水準が違うファンドでも、同じ目盛りで値動きを比べられるようにするため。
 */
export function buildChartRows(
  seriesList: FundSeries[],
  mode: DisplayMode,
): ChartRow[] {
  const rowsByDate = new Map<string, ChartRow>()

  for (const { fund, points } of seriesList) {
    if (points.length === 0) continue

    const base = points[0].nav

    for (const point of points) {
      const row = rowsByDate.get(point.date) ?? { date: point.date }
      row[fund.code] = mode === 'indexed' ? (point.nav / base) * 100 : point.nav
      rowsByDate.set(point.date, row)
    }
  }

  return [...rowsByDate.values()].sort((a, b) => a.date.localeCompare(b.date))
}
