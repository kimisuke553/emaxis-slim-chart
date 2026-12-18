import styles from './StatusMessage.module.css'

/** 読み込み中の表示 */
export function LoadingMessage() {
  return (
    // role="status" を付けると、読み上げソフトが内容を読み上げる
    <p className={styles.message} role="status">
      基準価額を読み込んでいます…
    </p>
  )
}
