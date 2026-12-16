import styles from './App.module.css'
import { SiteFooter } from './components/SiteFooter/SiteFooter'

function App() {
  return (
    <div className={styles.page}>
      <header>
        <h1 className={styles.title}>eMAXIS Slim 基準価額チャート</h1>
        <p className={styles.lead}>
          米国株式（S&P500）と全世界株式（オール・カントリー）の基準価額を、日別・月別のグラフで表示します。
        </p>
      </header>

      <main className={styles.main}>
        <p>グラフは準備中です。</p>
      </main>

      <SiteFooter />
    </div>
  )
}

export default App
