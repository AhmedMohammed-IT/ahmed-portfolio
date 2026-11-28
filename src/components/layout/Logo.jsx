import { useId } from 'react'
import styles from './Logo.module.css'

/** The Milafi mark: a folded gold "M" with the bilingual name. */
export function Logo() {
  const gradient = useId()
  return (
    <span className={styles.logo} dir="ltr">
      <svg className={styles.mark} viewBox="0 0 48 34" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbd79c" />
            <stop offset="1" stopColor="#d9913f" />
          </linearGradient>
        </defs>
        <path fill={`url(#${gradient})`} d="M0 34 8 0h10l6 15L30 0h10l8 34h-9l-4.6-21L28 28h-8l-6.4-15L9 34Z" />
      </svg>
      <span>Milafi</span>
      <span className={styles.bar} aria-hidden="true" />
      <span className={styles.arabic} lang="ar">
        ملفي
      </span>
    </span>
  )
}
