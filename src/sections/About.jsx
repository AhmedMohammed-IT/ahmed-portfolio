import { useState } from 'react'
import { ChevronDown, Quote, UserRound } from 'lucide-react'
import { useContent } from '@/context/LocaleContext'
import { Icon } from '@/components/ui/Icon'
import { DeskArt } from '@/components/art/DeskArt'
import styles from './About.module.css'

export function About() {
  const { about, ui } = useContent()
  const [open, setOpen] = useState(false)

  return (
    <section id="about" className={`panel ${styles.card}`} aria-labelledby="about-title">
      <div className={styles.top}>
        <div className={styles.text}>
          <h2 id="about-title" className="panel-title">
            <UserRound size={26} aria-hidden="true" />
            {ui.home.about}
          </h2>
          <p className={styles.summary}>{about.summary}</p>
        </div>
        <DeskArt className={styles.art} />
      </div>

      <ul className={styles.chips}>
        {about.chips.map((chip) => (
          <li key={chip.label}>
            <Icon name={chip.icon} size={15} />
            {chip.label}
          </li>
        ))}
        <li className={styles.moreItem}>
          <button type="button" className={styles.more} aria-expanded={open} aria-controls="about-more" onClick={() => setOpen((value) => !value)}>
            {open ? ui.home.less : ui.home.moreAbout}
            <ChevronDown size={15} aria-hidden="true" />
          </button>
        </li>
      </ul>

      <div id="about-more" className={styles.details} hidden={!open}>
        {about.story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <dl aria-label={ui.common.ariaQuickFacts}>
          {about.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <figure>
          <Quote size={20} aria-hidden="true" />
          <blockquote>{about.philosophy.quote}</blockquote>
          <figcaption>{about.philosophy.label}</figcaption>
        </figure>
      </div>
    </section>
  )
}
