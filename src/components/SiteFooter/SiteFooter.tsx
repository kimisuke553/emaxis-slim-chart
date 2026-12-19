import styles from './SiteFooter.module.css'

/** 運用会社のサイトにある、各ファンドのページ */
const FUND_PAGES = [
  {
    label: '米国株式（S&P500）',
    url: 'https://www.am.mufg.jp/fund/253266.html',
  },
  {
    label: '全世界株式（オール・カントリー）',
    url: 'https://www.am.mufg.jp/fund/253425.html',
  },
]

/** データの出典と、このサイトの位置づけ（免責） */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <h2 className={styles.heading}>データの出典とご注意</h2>
      <ul className={styles.list}>
        <li>
          基準価額は、三菱UFJアセットマネジメント株式会社のウェブサイトで公開されている、各ファンドの設定来の基準価額データを使用しています。
          <span className={styles.links}>
            ファンドのページ:
            {FUND_PAGES.map((page) => (
              // target="_blank" で別のタブに開く。rel="noreferrer" は、
              // 開いた先にこのサイトの情報を渡さないための指定
              <a
                key={page.url}
                href={page.url}
                target="_blank"
                rel="noreferrer"
              >
                {page.label}
              </a>
            ))}
          </span>
        </li>
        <li>
          指数（期間の最初の日 =
          100）と騰落率は、このサイトが基準価額から計算した値です。
        </li>
        <li>
          このサイトは個人が学習のために作成したもので、三菱UFJアセットマネジメント株式会社とは関係がありません。特定の金融商品の勧誘や、投資の助言を目的とするものではありません。
        </li>
        <li>
          表示している内容は過去の実績であり、将来の運用成果を示すものではありません。内容の正確性や完全性は保証しません。最新の情報は、運用会社のウェブサイトでご確認ください。
        </li>
      </ul>
    </footer>
  )
}
