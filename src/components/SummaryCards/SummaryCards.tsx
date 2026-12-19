import type { FundSummary } from '../../types/nav'
import { formatDate, formatPercent, formatYen } from '../../utils/format'
import { SeriesSwatch } from '../SeriesSwatch/SeriesSwatch'
import styles from './SummaryCards.module.css'

type Props = {
  summaries: FundSummary[]
}

/** ファンドごとの、最新の基準価額と期間の騰落率 */
export function SummaryCards({ summaries }: Props) {
  return (
    <ul className={styles.list}>
      {summaries.map(({ fund, start, latest, changeRate }) => (
        <li key={fund.code} className={styles.card}>
          <h2 className={styles.name}>
            <SeriesSwatch fund={fund} />
            {fund.name}
          </h2>
          <p className={styles.nav}>{formatYen(latest.nav)}</p>
          <dl className={styles.details}>
            <div className={styles.detail}>
              <dt>基準日</dt>
              <dd>{formatDate(latest.date)}</dd>
            </div>
            <div className={styles.detail}>
              <dt>期間の騰落率</dt>
              <dd>
                {formatPercent(changeRate)}
                <span className={styles.note}>
                  （{formatDate(start.date)} から）
                </span>
              </dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  )
}
