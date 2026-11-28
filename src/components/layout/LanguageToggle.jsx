import { useContent } from '@/context/LocaleContext'
import styles from './LanguageToggle.module.css'

export function LanguageToggle() {
  const { locale, setLocale, ui } = useContent()
  const target = locale === 'en' ? 'ar' : 'en'

  return (
    <button type="button" className={styles.toggle} onClick={() => setLocale(target)} aria-label={ui.common.switchLanguage} title={ui.common.switchLanguage}>
      {target === 'en' ? 'EN' : 'ع'}
    </button>
  )
}
