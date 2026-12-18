import type { Fund } from '../../types/nav'

type Props = {
  fund: Fund
}

/**
 * ファンドの線の見本（色と破線）。
 * チェックボックス・凡例・ツールチップ・要約カードで同じ見本を使い、
 * 「どの線がどのファンドか」を色だけに頼らずに伝える。
 */
export function SeriesSwatch({ fund }: Props) {
  return (
    <svg width="24" height="8" viewBox="0 0 24 8" aria-hidden="true">
      <line
        x1="0"
        y1="4"
        x2="24"
        y2="4"
        stroke={fund.color}
        strokeWidth="2"
        strokeDasharray={fund.dash}
      />
    </svg>
  )
}
