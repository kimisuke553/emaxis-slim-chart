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
import type { FundCode, Granularity, Period } from './types/nav'
import { buildChartRows } from './utils/buildChartRows'
import { filterByPeriod } from './utils/filterByPeriod'
import { thinOut } from './utils/thinOut'
import { toMonthly } from './utils/toMonthly'

const GRANULARITY_OPTIONS = [
  { value: 'daily', label: '日別' },
  { value: 'monthly', label: '月別' },
] as const

const PERIOD_OPTIONS = [
  { value: '1m', label: '1か月' },
  { value: '6m', label: '6か月' },
  { value: '1y', label: '1年' },
  { value: '3y', label: '3年' },
  { value: 'max', label: '設定来' },
] as const

/** グラフに描く点の数の上限。これを超えたら間引く */
const MAX_CHART_POINTS = 500

function App() {
  const { state, retry } = useNavHistories()
  const [selectedCodes, setSelectedCodes] = useState<FundCode[]>(
    FUNDS.map((fund) => fund.code),
  )
  const [granularity, setGranularity] = useState<Granularity>('daily')
  const [period, setPeriod] = useState<Period>('1y')

  const selectedFunds = useMemo(
    () => FUNDS.filter((fund) => selectedCodes.includes(fund.code)),
    [selectedCodes],
  )

  // 取得したデータを、画面に出す形に変換する。
  // 変換は、データや選択が変わったときだけやり直せばよいので、useMemo で結果を覚えておく
  const view = useMemo(() => {
    if (state.status !== 'success') return null

    // 粒度 → 期間、の順に変換する
    const seriesList = selectedFunds.map((fund) => {
      const daily = state.histories[fund.code]
      const points = granularity === 'monthly' ? toMonthly(daily) : daily
      return { fund, points: filterByPeriod(points, period) }
    })

    const allRows = buildChartRows(seriesList)
    const rows = thinOut(allRows, MAX_CHART_POINTS)

    return { rows, isThinned: rows.length < allRows.length }
  }, [state, selectedFunds, granularity, period])

  const handleGranularityChange = (next: Granularity) => {
    setGranularity(next)
    // 月別の「1か月」は点が 1〜2 個しかなく、グラフにならないので、6か月に切り替える
    if (next === 'monthly' && period === '1m') {
      setPeriod('6m')
    }
  }

  const periodOptions = PERIOD_OPTIONS.map((option) => ({
    ...option,
    disabled: granularity === 'monthly' && option.value === '1m',
  }))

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
            onChange={handleGranularityChange}
          />
          <SegmentedControl
            legend="期間"
            name="period"
            options={periodOptions}
            value={period}
            onChange={setPeriod}
          />
        </section>

        {state.status === 'loading' && <LoadingMessage />}

        {state.status === 'error' && (
          <ErrorMessage message={state.message} onRetry={retry} />
        )}

        {view !== null && selectedFunds.length === 0 && (
          <p className={styles.empty}>ファンドを 1 つ以上選んでください。</p>
        )}

        {view !== null && selectedFunds.length > 0 && (
          <>
            <NavChart rows={view.rows} funds={selectedFunds} />
            {view.isThinned && (
              <p className={styles.note}>
                点の数が多いため、等間隔に間引いて表示しています。
              </p>
            )}
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}

export default App
