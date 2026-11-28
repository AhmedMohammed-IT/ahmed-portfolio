import { useState } from 'react'
import { ChevronDown, Settings } from 'lucide-react'
import { useContent } from '@/context/LocaleContext'
import { TechIcon } from '@/components/ui/TechIcon'
import { SkillCard } from '@/components/cards/SkillCard'
import styles from './Skills.module.css'

export function Skills() {
  const { skillGroups, skillHighlights, ui } = useContent()
  const [open, setOpen] = useState(false)

  return (
    <section id="skills" className={`panel ${styles.card}`} aria-labelledby="skills-title">
      <div className={styles.grid}>
        <div className={styles.head}>
          <h2 id="skills-title" className="panel-title">
            <Settings size={26} aria-hidden="true" />
            {ui.home.skills}
          </h2>
          <p className="panel-sub">{ui.home.skillsText}</p>
          <button type="button" className={styles.all} aria-expanded={open} aria-controls="all-skills" onClick={() => setOpen((value) => !value)}>
            {open ? ui.home.less : ui.home.allSkills}
            <ChevronDown size={15} aria-hidden="true" />
          </button>
        </div>

        <ul className={styles.tiles}>
          {skillHighlights.tiles.map((tile) => (
            <li key={tile.name} data-brand={tile.icon || tile.lucide}>
              <TechIcon icon={tile.icon} lucide={tile.lucide} size={34} />
              <span>{tile.name}</span>
            </li>
          ))}
        </ul>

        <ul className={styles.bars}>
          {skillHighlights.bars.map((bar) => (
            <li key={bar.label}>
              <span className={styles.label}>{bar.label}</span>
              <span className={styles.level}>{bar.text}</span>
              <span className={styles.track} aria-hidden="true">
                <span style={{ '--fill': `${(bar.level / 3) * 100}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div id="all-skills" className={styles.groups} hidden={!open}>
        {skillGroups.map((group) => (
          <SkillCard key={group.id} group={group} levels={ui.skillLevels} />
        ))}
      </div>
    </section>
  )
}
