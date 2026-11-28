import { useState } from 'react'
import { ArrowDown, Briefcase, Headset } from 'lucide-react'
import { useContent } from '@/context/LocaleContext'
import { ExperienceCard } from '@/components/cards/ExperienceCard'
import styles from './Experience.module.css'

export function Experience() {
  const { experience, ui } = useContent()
  const [openId, setOpenId] = useState(null)

  return (
    <section id="experience" className={`panel ${styles.card}`} aria-labelledby="experience-title">
      <div className={styles.head}>
        <h2 id="experience-title" className="panel-title">
          <Briefcase size={26} aria-hidden="true" />
          {ui.home.experience}
        </h2>
        <p className="panel-sub">{ui.home.experienceText}</p>
      </div>

      <ol className={styles.timeline}>
        {experience.map((job) => {
          const open = openId === job.id
          return (
            <li key={job.id} className={styles.job}>
              <div className={styles.row}>
                <span className={styles.badge} aria-hidden="true">
                  <Headset size={22} />
                </span>
                <div>
                  <h3 className={styles.role}>{job.role}</h3>
                  <p className={styles.company}>{job.company}</p>
                  <p className={styles.period}>
                    <time>{job.start}</time> – <time>{job.end}</time>
                  </p>
                </div>
              </div>
              <button type="button" className={`pill pill-sm ${styles.toggle}`} aria-expanded={open} aria-controls={`job-${job.id}`} onClick={() => setOpenId(open ? null : job.id)}>
                {open ? ui.home.hideDetails : ui.home.details}
                <ArrowDown size={15} aria-hidden="true" className={open ? styles.flip : ''} />
              </button>
              <div id={`job-${job.id}`} className={styles.details} hidden={!open}>
                <ExperienceCard job={job} />
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
