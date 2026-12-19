import type { FundSeries } from '../types/nav'

/**
 * 複数のファンドの開始日をそろえる。
 * 全ファンドにデータがある最初の日（いちばん遅い開始日）より前の点を切り落とす。
 *
 * 設定日（運用を始めた日）が違うファンドを同じ条件で比べるための処理。
 * ファンドが 1 本だけなら何も変わらない。
 */
export function alignStart(seriesList: FundSeries[]): FundSeries[] {
  const startDates = seriesList
    .filter((series) => series.points.length > 0)
    .map((series) => series.points[0].date)

  if (startDates.length === 0) return seriesList

  const commonStart = startDates.reduce((latest, date) =>
    date > latest ? date : latest,
  )

  return seriesList.map((series) => ({
    ...series,
    points: series.points.filter((point) => point.date >= commonStart),
  }))
}
