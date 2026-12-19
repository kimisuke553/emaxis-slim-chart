/** ファンドコード。運用会社のサイトでファンドを指定する 6 桁の番号 */
export type FundCode = '253266' | '253425'

/** 画面で扱うファンドの定義 */
export type Fund = {
  code: FundCode
  /** 正式な名前（要約カードや凡例の補足に使う） */
  name: string
  /** 短い名前（チェックボックスや凡例に使う） */
  shortName: string
  /** グラフの線の色。CSS 変数で指定する */
  color: string
  /** 線の破線パターン。色だけに頼らず見分けるために使う */
  dash?: string
}

/** ある 1 日の基準価額 */
export type NavPoint = {
  /** 基準日。'2026-12-15' の形（ISO 8601） */
  date: string
  /** 基準価額（円） */
  nav: number
}

/** ファンドコードごとの基準価額の履歴 */
export type NavHistories = Record<FundCode, NavPoint[]>

/** 1 本のファンドと、その基準価額の並び */
export type FundSeries = {
  fund: Fund
  points: NavPoint[]
}

/** グラフの 1 行分。日付と、ファンドコードごとの値 */
export type ChartRow = { date: string } & Partial<Record<FundCode, number>>

/** 表示の粒度。日別か月別か */
export type Granularity = 'daily' | 'monthly'

/** 表示期間 */
export type Period = '1m' | '6m' | '1y' | '3y' | 'max'

/** 表示モード。開始日を 100 とした指数か、基準価額（円）か */
export type DisplayMode = 'indexed' | 'nav'

/** 要約カードに出す値 */
export type FundSummary = {
  fund: Fund
  /** 期間の最初の点 */
  start: NavPoint
  /** 期間の最後の点（最新） */
  latest: NavPoint
  /** 期間の騰落率（%） */
  changeRate: number
}
