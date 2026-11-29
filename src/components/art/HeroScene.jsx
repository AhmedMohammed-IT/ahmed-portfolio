import styles from './HeroScene.module.css'

/** Soft wave lines behind the introduction. */
export function HeroScene() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <svg className={styles.waves} viewBox="0 0 600 220" preserveAspectRatio="none" focusable="false">
        {[0, 1, 2, 3, 4, 5, 6].map((line) => (
          <path key={line} d={`M-20 ${70 + line * 11}C120 ${10 + line * 14} 250 ${190 - line * 4} 620 ${96 + line * 15}`} />
        ))}
      </svg>
    </div>
  )
}
