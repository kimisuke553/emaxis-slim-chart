import type { Fund } from '../types/nav'

/**
 * このアプリで表示するファンドの一覧。
 * 並び順が、チェックボックス・凡例・要約カードの並び順になる。
 */
export const FUNDS: readonly Fund[] = [
  {
    code: '253266',
    name: 'eMAXIS Slim 米国株式（S&P500）',
    shortName: '米国株式（S&P500）',
    color: 'var(--series-1)',
  },
  {
    code: '253425',
    name: 'eMAXIS Slim 全世界株式（オール・カントリー）',
    shortName: '全世界株式（オール・カントリー）',
    color: 'var(--series-2)',
    dash: '6 3',
  },
]
