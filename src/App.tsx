import { useMemo } from 'react'
import styles from './App.module.css'
import { NavChart } from './components/NavChart/NavChart'
import { SiteFooter } from './components/SiteFooter/SiteFooter'
import { ErrorMessage } from './components/StatusMessage/ErrorMessage'
import { LoadingMessage } from './components/StatusMessage/LoadingMessage'
import { FUNDS } from './constants/funds'
import { useNavHistories } from './hooks/useNavHistories'
import { buildChartRows } from './utils/buildChartRows'

function App() {
  const { state, retry } = useNavHistories()

  // 取得したデータを、画面に出す形に変換する。
  // 変換は、データが変わったときだけやり直せばよいので、useMemo で結果を覚えておく
  const rows = useMemo(() => {
    if (state.status !== 'success') return null

    const seriesList = FUNDS.map((fund) => ({
      fund,
      points: state.histories[fund.code],
    }))

    return buildChartRows(seriesList)
  }, [state])

  return (
    <div className={styles.page}>
      <header>
        <h1 className={styles.title}>eMAXIS Slim 基準価額チャート</h1>
        <p className={styles.lead}>
          米国株式（S&P500）と全世界株式（オール・カントリー）の基準価額を、日別・月別のグラフで表示します。
        </p>
      </header>

      <main className={styles.main}>
        {state.status === 'loading' && <LoadingMessage />}

        {state.status === 'error' && (
          <ErrorMessage message={state.message} onRetry={retry} />
        )}

        {rows !== null && <NavChart rows={rows} funds={FUNDS} />}
      </main>

      <SiteFooter />
    </div>
  )
}

export default App
