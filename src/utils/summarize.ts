import type { FundSeries, FundSummary } from '../types/nav'

/**
 * 要約カードに出す値（期間の最初の点、最新の点、期間の騰落率）を求める。
 * 点が 1 つもないときは null を返す。
 */
export function summarize(series: FundSeries): FundSummary | null {
  const start = series.points[0]
  const latest = series.points.at(-1)

  if (start === undefined || latest === undefined) return null

  return {
    fund: series.fund,
    start,
    latest,
    // 騰落率（%）= (最新の値 ÷ 最初の値 − 1) × 100
    changeRate: (latest.nav / start.nav - 1) * 100,
  }
}
