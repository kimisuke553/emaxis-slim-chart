import styles from './SegmentedControl.module.css'

type Option<T extends string> = {
  value: T
  label: string
  disabled?: boolean
}

type Props<T extends string> = {
  /** 選択肢全体の見出し（例: 「期間」） */
  legend: string
  /** ラジオボタンのグループ名。ページの中で重ならない名前にする */
  name: string
  options: readonly Option<T>[]
  value: T
  onChange: (value: T) => void
}

/**
 * いくつかの選択肢から 1 つを選ぶ、横並びのボタン。
 * 見た目はボタンだが、中身はラジオボタンなので、キーボードの矢印キーでも選べる。
 *
 * <T extends string> は「ジェネリクス」。value の型を使う側が決められるので、
 * 粒度・期間・表示モードのどれにも同じ部品を使える。
 */
export function SegmentedControl<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: Props<T>) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option.value} className={styles.option}>
            <input
              type="radio"
              className={styles.input}
              name={name}
              value={option.value}
              checked={option.value === value}
              disabled={option.disabled}
              onChange={() => onChange(option.value)}
            />
            <span className={styles.label}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
