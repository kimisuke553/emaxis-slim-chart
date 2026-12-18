const yenFormatter = new Intl.NumberFormat('ja-JP')

/** '2026-12-15' → '2026/12/15' */
export function formatDate(date: string): string {
  return date.replaceAll('-', '/')
}

/** '2026-12-15' → '2026/12'。グラフの横軸の目盛りに使う */
export function formatYearMonth(date: string): string {
  return date.slice(0, 7).replace('-', '/')
}

/** 41752 → '41,752円' */
export function formatYen(value: number): string {
  return `${yenFormatter.format(value)}円`
}

/** '2026-12-15' → '12/15'。期間が短いときの、横軸の目盛りに使う */
export function formatMonthDay(date: string): string {
  return date.slice(5).replace('-', '/')
}
