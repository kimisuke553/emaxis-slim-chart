import type { NavPoint } from '../types/nav'

/** CSV の 2 行目（見出し）の先頭。形式が変わっていないかの確認に使う */
const HEADER_PREFIX = '基準日,基準価額'

/** '2026/12/15' の形の日付 */
const DATE_PATTERN = /^(\d{4})\/(\d{2})\/(\d{2})$/

/**
 * 設定来の基準価額 CSV（文字列）を、基準日と基準価額の配列に変換する。
 *
 * CSV は次の形をしている。
 *   1 行目: ファンド名
 *   2 行目: 基準日,基準価額(円),基準価額（分配金再投資）(円),分配金（税引前）(円),純資産総額（億円）
 *   3 行目以降: 2018/07/03,10038,10038,,0.01
 *
 * 形が想定と違うときは、空の配列を返さずにエラーを投げる。
 * 「データが 0 件」と「読み取りに失敗した」を画面で区別できるようにするため。
 */
export function parseNavCsv(csvText: string): NavPoint[] {
  const lines = csvText.split(/\r?\n/)

  if (!lines[1]?.startsWith(HEADER_PREFIX)) {
    throw new Error('CSV の見出しが想定と違います')
  }

  const points: NavPoint[] = []

  lines.slice(2).forEach((line, index) => {
    if (line.trim() === '') return

    const [rawDate, rawNav] = line.split(',')
    const matched = DATE_PATTERN.exec(rawDate)
    const nav = Number(rawNav)

    if (matched === null || !rawNav || !Number.isFinite(nav)) {
      // index は 3 行目を 0 として数えているので、行番号にするには 3 を足す
      throw new Error(`CSV の ${index + 3} 行目を読み取れませんでした`)
    }

    const [, year, month, day] = matched
    points.push({ date: `${year}-${month}-${day}`, nav })
  })

  if (points.length === 0) {
    throw new Error('CSV に基準価額のデータがありません')
  }

  // 以降の処理は「日付の古い順」を前提にするので、ここで保証しておく
  return points.sort((a, b) => a.date.localeCompare(b.date))
}
