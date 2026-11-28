import { useContent } from '@/context/LocaleContext'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { ProjectCard } from '@/components/cards/ProjectCard'
import styles from './AllProjects.module.css'

export default function AllProjects() {
  const { projects, ui } = useContent()
  const copy = ui.sections.projects
  useDocumentTitle(`${ui.home.projectsPage} | Milafi`)

  return (
    <div className={`container ${styles.page}`}>
      <h1>{ui.home.projectsPage}</h1>
      <p>{copy.description}</p>
      <ul>
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} copy={copy} />
          </li>
        ))}
      </ul>
    </div>
  )
}
