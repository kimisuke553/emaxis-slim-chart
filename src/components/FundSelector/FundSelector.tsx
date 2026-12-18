import type { Fund, FundCode } from '../../types/nav'
import { SeriesSwatch } from '../SeriesSwatch/SeriesSwatch'
import styles from './FundSelector.module.css'

type Props = {
  funds: readonly Fund[]
  selectedCodes: FundCode[]
  onChange: (selectedCodes: FundCode[]) => void
}

/** 表示するファンドを選ぶチェックボックス */
export function FundSelector({ funds, selectedCodes, onChange }: Props) {
  const handleToggle = (code: FundCode, checked: boolean) => {
    // 選んだ順ではなく、funds の並び順を保つ
    const next = funds
      .map((fund) => fund.code)
      .filter((fundCode) =>
        fundCode === code ? checked : selectedCodes.includes(fundCode),
      )

    onChange(next)
  }

  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>ファンド</legend>
      <div className={styles.options}>
        {funds.map((fund) => (
          <label key={fund.code} className={styles.option}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={selectedCodes.includes(fund.code)}
              onChange={(event) =>
                handleToggle(fund.code, event.target.checked)
              }
            />
            <SeriesSwatch fund={fund} />
            <span>{fund.shortName}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
