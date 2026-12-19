import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ChartRow, DisplayMode, Fund } from '../../types/nav'
import {
  formatDate,
  formatIndex,
  formatMonthDay,
  formatYearMonth,
  formatYen,
} from '../../utils/format'
import { pickMonthTicks } from '../../utils/pickMonthTicks'
import { SeriesSwatch } from '../SeriesSwatch/SeriesSwatch'
import styles from './NavChart.module.css'

type Props = {
  rows: ChartRow[]
  funds: readonly Fund[]
  mode: DisplayMode
}

/** 横軸の目盛りの数の上限 */
const MAX_X_TICKS = 12

const axisNumberFormatter = new Intl.NumberFormat('ja-JP', {
  maximumFractionDigits: 1,
})

/** 基準価額または指数の折れ線グラフ */
export function NavChart({ rows, funds, mode }: Props) {
  const formatValue = mode === 'indexed' ? formatIndex : formatYen

  // 月の目盛りが 3 個以上取れるときは「年/月」、取れない短い期間では「月/日」で表示する
  const monthTicks = pickMonthTicks(
    rows.map((row) => row.date),
    MAX_X_TICKS,
  )
  const usesMonthTicks = monthTicks.length >= 3

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        <ul className={styles.legend}>
          {funds.map((fund) => (
            <li key={fund.code} className={styles.legendItem}>
              <SeriesSwatch fund={fund} />
              {fund.shortName}
            </li>
          ))}
        </ul>
        <span className={styles.unit}>
          {mode === 'indexed' ? '期間の最初の日 = 100' : '単位: 円'}
        </span>
      </figcaption>
      <div className={styles.chart}>
        <LineChart
          responsive
          className={styles.plot}
          data={rows}
          margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
        >
          <CartesianGrid vertical={false} stroke="var(--grid)" />
          <XAxis
            dataKey="date"
            ticks={usesMonthTicks ? monthTicks : undefined}
            tickFormatter={usesMonthTicks ? formatYearMonth : formatMonthDay}
            minTickGap={24}
            tickLine={false}
            axisLine={{ stroke: 'var(--axis)' }}
            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
          />
          <YAxis
            domain={['auto', 'auto']}
            // 目盛りを 1・2・5 の倍数（100、200、500 など）にそろえる
            niceTicks="snap125"
            tickFormatter={(value: number) => axisNumberFormatter.format(value)}
            width={52}
            tickLine={false}
            axisLine={false}
            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
          />
          {mode === 'indexed' && <ReferenceLine y={100} stroke="var(--axis)" />}
          <Tooltip
            cursor={{ stroke: 'var(--axis)' }}
            // アニメーションを切り、マウスの動きにすぐ追従させる
            isAnimationActive={false}
            content={({ active, payload }) => {
              const row = payload[0]?.payload as ChartRow | undefined
              if (!active || row === undefined) return null

              return (
                <div className={styles.tooltip}>
                  <p className={styles.tooltipDate}>{formatDate(row.date)}</p>
                  <ul className={styles.tooltipList}>
                    {funds.map((fund) => {
                      const value = row[fund.code]
                      if (value === undefined) return null

                      return (
                        <li key={fund.code} className={styles.tooltipItem}>
                          <SeriesSwatch fund={fund} />
                          <span className={styles.tooltipName}>
                            {fund.shortName}
                          </span>
                          <span className={styles.tooltipValue}>
                            {formatValue(value)}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            }}
          />
          {funds.map((fund) => (
            <Line
              key={fund.code}
              dataKey={fund.code}
              name={fund.shortName}
              stroke={fund.color}
              strokeWidth={2}
              strokeDasharray={fund.dash}
              // 点の丸印とアニメーションは、点が多いと描画が重くなるので切る
              dot={false}
              isAnimationActive={false}
              connectNulls
            />
          ))}
        </LineChart>
      </div>
    </figure>
  )
}
