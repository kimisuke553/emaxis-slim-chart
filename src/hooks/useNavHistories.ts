import { useEffect, useState } from 'react'
import { FUNDS } from '../constants/funds'
import { fetchNavHistory } from '../services/fetchNavHistory'
import type { NavHistories } from '../types/nav'

/**
 * 取得の状態。status の値によって、持っている項目が変わる。
 * 「読み込み中なのにデータがある」のような、ありえない組み合わせを型で防ぐ。
 */
export type NavHistoriesState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; histories: NavHistories }

/**
 * すべてのファンドの基準価額を取得する。
 *
 * ファンドは 2 本で、1 本あたり 70KB ほどしかないので、最初にまとめて取得する。
 * こうすると、ファンドの選択を変えたときに通信が起きず、表示がすぐ切り替わる。
 */
export function useNavHistories() {
  const [state, setState] = useState<NavHistoriesState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    Promise.all(
      FUNDS.map((fund) => fetchNavHistory(fund.code, controller.signal)),
    )
      .then((results) => {
        const histories = Object.fromEntries(
          FUNDS.map((fund, index) => [fund.code, results[index]]),
        ) as NavHistories

        setState({ status: 'success', histories })
      })
      .catch((error: unknown) => {
        // 取得を取り消したときのエラーは、画面に出さない
        if (controller.signal.aborted) return

        setState({
          status: 'error',
          message:
            error instanceof Error
              ? error.message
              : '基準価額を取得できませんでした',
        })
      })

    // 画面から外れたときや、再取得するときに、進行中の通信を取り消す
    return () => controller.abort()
  }, [attempt])

  /** もう一度取得する。attempt が変わると、上の useEffect がもう一度動く */
  const retry = () => {
    setState({ status: 'loading' })
    setAttempt((current) => current + 1)
  }

  return { state, retry }
}
