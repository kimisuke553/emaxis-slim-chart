import type { ChartRow, FundSeries } from '../types/nav'

/**
 * ファンドごとの並びを、Recharts に渡す「日付ごとの行」にまとめる。
 *
 *   [{ fund: A, points: [{ date: '2026-12-14', nav: 100 }] }, { fund: B, ... }]
 *     → [{ date: '2026-12-14', '253266': 100, '253425': 200 }]
 */
export function buildChartRows(seriesList: FundSeries[]): ChartRow[] {
  const rowsByDate = new Map<string, ChartRow>()

  for (const { fund, points } of seriesList) {
    for (const point of points) {
      const row = rowsByDate.get(point.date) ?? { date: point.date }
      row[fund.code] = point.nav
      rowsByDate.set(point.date, row)
    }
  }

  return [...rowsByDate.values()].sort((a, b) => a.date.localeCompare(b.date))
}
