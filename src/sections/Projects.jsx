import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink, FileText, Rocket } from 'lucide-react'
import { useContent } from '@/context/LocaleContext'
import styles from './Projects.module.css'

const thumb = (src) => src.replace(/\.webp$/, '-640.webp')

export function Projects() {
  const { projects, ui, dir } = useContent()
  const Forward = dir === 'rtl' ? ArrowLeft : ArrowRight
  // the design places the portfolio first on the reading side and the restaurant last
  const ordered = [...projects].reverse()

  return (
    <section id="projects" className={`panel ${styles.card}`} aria-labelledby="projects-title">
      <ul className={styles.list}>
        {ordered.map((project) => {
          const shot = project.screenshots[0]
          return (
            <li key={project.slug} className={styles.item}>
              <div className={styles.cover}>
                {shot && <img src={thumb(shot.src)} alt={shot.alt} width="640" height="400" loading="lazy" decoding="async" />}
              </div>
              <div className={styles.caption}>
                <div className={styles.captionText}>
                  <h3>
                    {/* the title link covers the whole card and opens the case study */}
                    <Link to={`/projects/${project.slug}`} className={styles.stretch}>
                      {project.cardTitle}
                    </Link>
                  </h3>
                  <p>{project.cardText}</p>
                </div>
                {project.links.live ? (
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={styles.open} aria-label={`${ui.home.visit}: ${project.cardTitle}`}>
                    <ExternalLink size={19} aria-hidden="true" />
                  </a>
                ) : (
                  <span className={styles.open} title={ui.home.caseStudy}>
                    <FileText size={19} aria-hidden="true" />
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </ul>

      <div className={styles.head}>
        <h2 id="projects-title" className="panel-title">
          <Rocket size={26} aria-hidden="true" />
          {ui.home.projects}
        </h2>
        <p className="panel-sub">{ui.home.projectsText}</p>
        <Link to="/projects" className="pill pill-gold pill-sm">
          {ui.home.allProjects}
          <Forward size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
