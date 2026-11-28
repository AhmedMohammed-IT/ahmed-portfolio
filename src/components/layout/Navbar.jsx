import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Download, Menu, X } from 'lucide-react'
import { useContent } from '@/context/LocaleContext'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolled } from '@/hooks/useScrollState'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import { LanguageToggle } from './LanguageToggle'
import styles from './Navbar.module.css'

const WIDE = '(min-width: 1041px)'

export function Navbar() {
  const { ui, profile } = useContent()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  // "cv" is a file, not a place on the page
  const ids = useMemo(() => ui.nav.map((item) => item.id).filter((id) => id !== 'cv'), [ui.nav])
  const spied = useActiveSection(ids, isHome)
  let activeId = null
  if (isHome) activeId = spied ?? 'home'
  else if (pathname.startsWith('/projects')) activeId = 'projects'

  // Escape closes the mobile menu; body scroll is locked while it is open.
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  // Leaving the mobile layout (e.g. rotating a tablet) closes the menu.
  useEffect(() => {
    const query = window.matchMedia(WIDE)
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const renderLink = (item, className) =>
    item.id === 'cv' ? (
      <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className={className} onClick={() => setOpen(false)}>
        {item.label}
      </a>
    ) : (
      <Link
        to={{ pathname: '/', hash: `#${item.id}` }}
        className={`${className} ${activeId === item.id ? styles.active : ''}`}
        aria-current={activeId === item.id ? 'true' : undefined}
        onClick={() => setOpen(false)}
      >
        {item.label}
      </Link>
    )

  return (
    <header className={`${styles.header} ${scrolled || open ? styles.scrolled : ''} no-print`}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.brand} onClick={() => setOpen(false)} aria-label={`Milafi | ملفي — ${ui.common.home}`}>
          <Logo />
        </Link>

        <nav className={styles.desktopNav} aria-label={ui.common.primaryNav}>
          <ul className={styles.links}>
            {ui.nav.map((item) => (
              <li key={item.id}>{renderLink(item, styles.link)}</li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui.common.closeMenu : ui.common.openMenu}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={styles.mobile} hidden={!open}>
        <nav aria-label={ui.common.mobileNav} className="container">
          <ul className={styles.mobileLinks}>
            {ui.nav.map((item) => (
              <li key={item.id}>{renderLink(item, styles.mobileLink)}</li>
            ))}
          </ul>
          <a href={profile.cvUrl} download={profile.cvDownloadName} className={`pill pill-gold ${styles.mobileCv}`} onClick={() => setOpen(false)}>
            <Download size={17} aria-hidden="true" />
            {ui.common.downloadCv}
          </a>
        </nav>
      </div>
    </header>
  )
}
