import styles from '../page.module.css'

export default function TextHighlight({ children }: { children: string }) {
  return (
    <span className={styles.highlight_container}>
      <span className={styles.highlight}>{children}
      </span>
    </span>
  )
}
