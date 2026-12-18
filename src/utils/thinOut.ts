/**
 * 配列を、おおよそ maxPoints 個以下になるように等間隔で間引く。
 *
 * 画面の横幅より点の数が多いと、線の見た目は変わらないのに描画だけが重くなる。
 * そこで「k 個おきに 1 個」を残す。最初と最後の要素は必ず残すので、
 * 結果は最大で maxPoints + 1 個になる。
 */
export function thinOut<T>(items: readonly T[], maxPoints: number): T[] {
  if (items.length <= maxPoints) return [...items]

  const step = Math.ceil(items.length / maxPoints)
  const thinned = items.filter((_, index) => index % step === 0)

  // 最後の要素（最新の値）が間引かれていたら、付け足す
  const last = items[items.length - 1]
  if (thinned[thinned.length - 1] !== last) {
    thinned.push(last)
  }

  return thinned
}
