import { useContent } from '@/context/LocaleContext'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { Stats } from '@/sections/Stats'
import { Skills } from '@/sections/Skills'
import { Projects } from '@/sections/Projects'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { Contact } from '@/sections/Contact'
import styles from './Home.module.css'

export default function Home() {
  const { projects, experience } = useContent()

  return (
    <>
      <Hero />
      <div className={`container ${styles.body}`}>
        <div className="home-row row-about">
          <About />
          <Stats />
        </div>
        <Skills />
        {projects.length > 0 && <Projects />}
        <Education />
        <div className="home-row row-work">
          {experience.length > 0 && <Experience />}
          <Contact />
        </div>
      </div>
    </>
  )
}
