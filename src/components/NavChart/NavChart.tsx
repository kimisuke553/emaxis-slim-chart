import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts'
import type { ChartRow, Fund } from '../../types/nav'
import { formatDate, formatYearMonth, formatYen } from '../../utils/format'
import { SeriesSwatch } from '../SeriesSwatch/SeriesSwatch'
import styles from './NavChart.module.css'

type Props = {
  rows: ChartRow[]
  funds: readonly Fund[]
}

const axisNumberFormatter = new Intl.NumberFormat('ja-JP', {
  maximumFractionDigits: 1,
})

/** 基準価額の折れ線グラフ */
export function NavChart({ rows, funds }: Props) {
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
        <span className={styles.unit}>単位: 円</span>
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
            tickFormatter={formatYearMonth}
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
                            {formatYen(value)}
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
