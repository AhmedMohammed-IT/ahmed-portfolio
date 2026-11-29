import { ChevronDown, Download, Hand, Mouse, Send } from 'lucide-react'
import { useContent } from '@/context/LocaleContext'
import { HeroScene } from '@/components/art/HeroScene'
import styles from './Hero.module.css'

export function Hero() {
  const { profile, ui, locale } = useContent()
  const { hero } = profile
  const altLang = locale === 'ar' ? 'en' : 'ar'

  // Each piece rises in one after the other; --d sets its delay.
  const rise = (delay, extra = '') => ({ className: `${styles.rise} ${extra}`.trim(), style: { '--d': `${delay}ms` } })

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <HeroScene />

      <div className={`container ${styles.stage}`}>
        <div className={styles.copy}>
          <p {...rise(0, styles.greetingRow)}>
            <span className={styles.greeting}>
              <Hand size={19} aria-hidden="true" />
              {hero.greeting}
            </span>
          </p>

          <h1 id="hero-title" {...rise(80, styles.title)}>
            <span className={styles.name}>{hero.displayName}</span>
            <span className={styles.altName} lang={altLang} dir="auto">
              {hero.altName}
            </span>
          </h1>

          <p {...rise(180, styles.headline)}>{hero.headline}</p>
          <p {...rise(260, styles.slogan)}>{hero.slogan}</p>

          <div {...rise(340, styles.actions)}>
            <a href="#contact" className="pill">
              <Send size={17} aria-hidden="true" />
              {ui.common.contactMe}
            </a>
            <a href={profile.cvUrl} download={profile.cvDownloadName} className="pill pill-gold">
              <Download size={18} aria-hidden="true" />
              {ui.common.downloadCv}
            </a>
          </div>

          <a href="#about" {...rise(460, styles.scroll)}>
            <Mouse size={26} strokeWidth={1.4} aria-hidden="true" />
            <span>{ui.home.scroll}</span>
            <ChevronDown size={15} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.visual}>
          <img
            src="/portrait.webp"
            srcSet="/portrait-720.webp 720w, /portrait.webp 1214w"
            sizes="(max-width: 860px) 100vw, 560px"
            alt={hero.portraitAlt}
            width="1214"
            height="1295"
            fetchPriority="high"
            className={styles.portrait}
          />
        </div>

        <p className={styles.motto}>
          {hero.motto.map((line) => (
            <span key={line}>{line}</span>
          ))}
          <svg viewBox="0 0 130 36" aria-hidden="true" focusable="false">
            <path d="M3 31C40 14 78 4 127 3c-43 9-78 18-124 28Z" fill="currentColor" />
          </svg>
        </p>
      </div>
    </section>
  )
}
