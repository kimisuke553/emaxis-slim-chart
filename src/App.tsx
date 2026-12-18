import { useMemo, useState } from 'react'
import styles from './App.module.css'
import { FundSelector } from './components/FundSelector/FundSelector'
import { NavChart } from './components/NavChart/NavChart'
import { SegmentedControl } from './components/SegmentedControl/SegmentedControl'
import { SiteFooter } from './components/SiteFooter/SiteFooter'
import { ErrorMessage } from './components/StatusMessage/ErrorMessage'
import { LoadingMessage } from './components/StatusMessage/LoadingMessage'
import { FUNDS } from './constants/funds'
import { useNavHistories } from './hooks/useNavHistories'
import type { FundCode, Granularity } from './types/nav'
import { buildChartRows } from './utils/buildChartRows'
import { toMonthly } from './utils/toMonthly'

const GRANULARITY_OPTIONS = [
  { value: 'daily', label: '日別' },
  { value: 'monthly', label: '月別' },
] as const

function App() {
  const { state, retry } = useNavHistories()
  const [selectedCodes, setSelectedCodes] = useState<FundCode[]>(
    FUNDS.map((fund) => fund.code),
  )
  const [granularity, setGranularity] = useState<Granularity>('daily')

  const selectedFunds = useMemo(
    () => FUNDS.filter((fund) => selectedCodes.includes(fund.code)),
    [selectedCodes],
  )

  // 取得したデータを、画面に出す形に変換する。
  // 変換は、データや選択が変わったときだけやり直せばよいので、useMemo で結果を覚えておく
  const rows = useMemo(() => {
    if (state.status !== 'success') return null

    const seriesList = selectedFunds.map((fund) => {
      const daily = state.histories[fund.code]
      const points = granularity === 'monthly' ? toMonthly(daily) : daily
      return { fund, points }
    })

    return buildChartRows(seriesList)
  }, [state, selectedFunds, granularity])

  return (
    <div className={styles.page}>
      <header>
        <h1 className={styles.title}>eMAXIS Slim 基準価額チャート</h1>
        <p className={styles.lead}>
          米国株式（S&P500）と全世界株式（オール・カントリー）の基準価額を、日別・月別のグラフで表示します。
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.controls} aria-label="表示の設定">
          <FundSelector
            funds={FUNDS}
            selectedCodes={selectedCodes}
            onChange={setSelectedCodes}
          />
          <SegmentedControl
            legend="粒度"
            name="granularity"
            options={GRANULARITY_OPTIONS}
            value={granularity}
            onChange={setGranularity}
          />
        </section>

        {state.status === 'loading' && <LoadingMessage />}

        {state.status === 'error' && (
          <ErrorMessage message={state.message} onRetry={retry} />
        )}

        {rows !== null && selectedFunds.length === 0 && (
          <p className={styles.empty}>ファンドを 1 つ以上選んでください。</p>
        )}

        {rows !== null && selectedFunds.length > 0 && (
          <NavChart rows={rows} funds={selectedFunds} />
        )}
      </main>

      <SiteFooter />
    </div>
  )
}

export default App
