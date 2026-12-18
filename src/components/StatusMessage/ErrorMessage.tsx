import styles from './StatusMessage.module.css'

type Props = {
  message: string
  onRetry: () => void
}

/** エラーの表示。もう一度取得するボタンを付ける */
export function ErrorMessage({ message, onRetry }: Props) {
  return (
    // role="alert" を付けると、読み上げソフトがすぐに読み上げる
    <div className={styles.message} role="alert">
      <p className={styles.errorTitle}>
        <span aria-hidden="true">⚠ </span>
        データを表示できませんでした
      </p>
      <p className={styles.errorDetail}>{message}</p>
      <button type="button" className={styles.retryButton} onClick={onRetry}>
        もう一度読み込む
      </button>
    </div>
  )
}
