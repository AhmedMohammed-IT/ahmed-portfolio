import { useContent } from '@/context/LocaleContext'
import { Icon } from '@/components/ui/Icon'
import styles from './Stats.module.css'

/** Headline numbers, taken from the CV. */
export function Stats() {
  const { profile, ui } = useContent()
  return (
    <section id="stats" className={`panel ${styles.card}`} aria-label={ui.home.statsLabel}>
      <ul className={styles.list}>
        {profile.stats.map((stat) => (
          <li key={stat.label}>
            <Icon name={stat.icon} size={30} strokeWidth={1.7} />
            <strong dir="ltr">{stat.value}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
