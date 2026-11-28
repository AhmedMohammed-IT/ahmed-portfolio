import { Award, GraduationCap } from 'lucide-react'
import { useContent } from '@/context/LocaleContext'
import styles from './Education.module.css'

export function Education() {
  const { education, ui } = useContent()

  return (
    <section id="education" className={`panel ${styles.card}`} aria-labelledby="education-title">
      <h2 id="education-title" className="panel-title">
        <GraduationCap size={26} aria-hidden="true" />
        {ui.home.education}
      </h2>
      <ul className={styles.list}>
        {education.degrees.map((degree) => (
          <li key={degree.institution} className={styles.item}>
            <GraduationCap size={19} aria-hidden="true" />
            <p>
              <strong>
                {degree.degree} · {degree.field}
              </strong>
              <span>
                {degree.institution} · <bdi>{degree.period}</bdi>
              </span>
            </p>
          </li>
        ))}
        {education.certifications.map((cert) => (
          <li key={cert.title} className={styles.item}>
            <Award size={19} aria-hidden="true" />
            <p>
              <strong>{cert.title}</strong>
              <span>
                {cert.issuer} · <time>{cert.date}</time>
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
