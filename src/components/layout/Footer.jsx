import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useContent } from '@/context/LocaleContext'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { isExternal } from '@/utils/links'
import { Logo } from './Logo'
import styles from './Footer.module.css'

const FOOTER_LINKS = ['home', 'about', 'projects', 'contact']

export function Footer() {
  const { profile, socialLinks, ui } = useContent()
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" aria-label={`Milafi | ملفي — ${ui.common.home}`} className={styles.logo}>
          <Logo />
        </Link>

        <p className={styles.slogan}>
          <Heart size={18} aria-hidden="true" />
          {ui.home.footerSlogan}
        </p>

        <nav aria-label={ui.common.primaryNav}>
          <ul className={styles.links}>
            {ui.nav
              .filter((item) => FOOTER_LINKS.includes(item.id))
              .map((item) => (
                <li key={item.id}>
                  <Link to={{ pathname: '/', hash: `#${item.id}` }}>{item.label}</Link>
                </li>
              ))}
          </ul>
        </nav>

        <ul className={styles.social}>
          {socialLinks.map((link) => (
            <li key={link.id}>
              <a href={link.url} aria-label={link.label} {...(isExternal(link.url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <BrandIcon name={link.id} size={21} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className={`container ${styles.legal}`}>
        © {year} {profile.name} · {ui.footer.rights}
      </p>
    </footer>
  )
}
