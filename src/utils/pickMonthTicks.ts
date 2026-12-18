/** 目盛りの間隔（月数）の候補。きりのよい間隔だけを使う */
const STEP_CANDIDATES = [1, 2, 3, 6, 12, 24]

/**
 * 横軸に置く目盛りの日付を選ぶ。各月の最初の日付を候補にして、
 * 目盛りが maxTicks 個以下になるように、きりのよい間隔（3 か月ごと、1 年ごとなど）で残す。
 *
 * 間隔が 12 か月なら 1 月、6 か月なら 1 月と 7 月、のように毎年同じ月が残る。
 * dates は日付の古い順に並んでいる前提。
 */
export function pickMonthTicks(dates: string[], maxTicks: number): string[] {
  const monthStarts: string[] = []
  let previousMonth = ''

  for (const date of dates) {
    const month = date.slice(0, 7)
    if (month !== previousMonth) {
      monthStarts.push(date)
      previousMonth = month
    }
  }

  const step =
    STEP_CANDIDATES.find(
      (candidate) => monthStarts.length / candidate <= maxTicks,
    ) ?? 24

  return monthStarts.filter((date) => {
    const [year, month] = date.split('-').map(Number)
    return (year * 12 + (month - 1)) % step === 0
  })
}
