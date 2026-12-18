/** 1 桁の数を '07' のように 2 桁にそろえる */
function pad(value: number): string {
  return String(value).padStart(2, '0')
}

/**
 * 'YYYY-MM-DD' の日付を、指定した月数だけずらす。months が負なら過去へ。
 *
 * ずらした先の月にその日がないときは、月の末日に丸める。
 * 例: 3 月 31 日の 1 か月前は 2 月 28 日（うるう年は 29 日）。
 *
 * Date に時刻やタイムゾーンを持たせると日付が 1 日ずれることがあるので、
 * 年・月・日を数値として計算し、Date は「その月が何日まであるか」を調べるためだけに使う。
 */
export function shiftMonths(date: string, months: number): string {
  const [year, month, day] = date.split('-').map(Number)

  // 西暦 0 年 1 月からの通算の月数にして足し引きすると、年またぎを考えなくて済む
  const totalMonths = year * 12 + (month - 1) + months
  const newYear = Math.floor(totalMonths / 12)
  const newMonth = (totalMonths % 12) + 1

  // 「翌月の 0 日」は「その月の末日」になる
  const lastDay = new Date(Date.UTC(newYear, newMonth, 0)).getUTCDate()
  const newDay = Math.min(day, lastDay)

  return `${newYear}-${pad(newMonth)}-${pad(newDay)}`
}
