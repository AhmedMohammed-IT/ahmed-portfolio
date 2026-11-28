import { useId, useState } from 'react'
import { ChevronDown, PenLine, Phone, Send } from 'lucide-react'
import { useContent } from '@/context/LocaleContext'
import { CopyButton } from '@/components/ui/CopyButton'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { isExternal } from '@/utils/links'
import styles from './Contact.module.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const INITIAL = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const { profile, socialLinks, ui } = useContent()
  const text = ui.contact
  const formId = useId()

  const [open, setOpen] = useState(false)
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    if (sent) setSent(false)
  }

  function validate() {
    const next = {}
    if (!values.name.trim()) next.name = text.form.errors.name
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = text.form.errors.email
    if (!values.message.trim()) next.message = text.form.errors.message
    return next
  }

  // There is no backend, so the form builds a mailto: link. Nothing is stored or sent by this site.
  function handleSubmit(event) {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const subject = values.subject.trim() || `Portfolio message from ${values.name.trim()}`
    const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const fieldProps = (field) => ({
    id: `${formId}-${field}`,
    value: values[field],
    onChange: update(field),
    'aria-invalid': errors[field] ? 'true' : undefined,
    'aria-describedby': errors[field] ? `${formId}-${field}-error` : undefined,
  })

  const renderError = (field) =>
    errors[field] ? (
      <p id={`${formId}-${field}-error`} className={styles.error}>
        {errors[field]}
      </p>
    ) : null

  return (
    <section id="contact" className={`panel ${styles.card}`} aria-labelledby="contact-title">
      <div className={styles.intro}>
        <svg className={styles.plane} viewBox="0 0 120 96" aria-hidden="true" focusable="false">
          <path d="M116 4 6 46l32 12Z" fill="#f9d49a" />
          <path d="M116 4 38 58l6 32Z" fill="#c9832f" />
          <path d="M116 4 38 58l48 18Z" fill="#eeb262" />
        </svg>
        <div>
          <h2 id="contact-title" className={styles.title}>
            {ui.home.contact}
          </h2>
          <p className="panel-sub">{ui.home.contactText}</p>
        </div>
      </div>

      <ul className={styles.links}>
        {['email', 'github', 'linkedin'].map((id) => socialLinks.find((link) => link.id === id)).filter(Boolean).map((link) => (
          <li key={link.id}>
            <a href={link.url} className="pill pill-sm" {...(isExternal(link.url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <BrandIcon name={link.id} size={17} />
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {profile.showPhone && (
        <a href={`tel:${profile.phoneIntl}`} className={styles.mailRow}>
          <Phone size={16} aria-hidden="true" />
          <span dir="ltr">{profile.phone}</span>
        </a>
      )}

      <div className={styles.bottom}>
        <div className={styles.mailRow}>
        <a href={`mailto:${profile.email}`} dir="ltr">
          {profile.email}
        </a>
        <CopyButton text={profile.email} label={text.copy} copiedLabel={text.copied} failedLabel={text.copyFailed} />
      </div>

      <button type="button" className={styles.write} aria-expanded={open} aria-controls={`${formId}-form`} onClick={() => setOpen((value) => !value)}>
        <PenLine size={16} aria-hidden="true" />
        {ui.home.writeMessage}
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      </div>

      <form id={`${formId}-form`} className={styles.form} onSubmit={handleSubmit} noValidate aria-label={text.form.title} hidden={!open}>
        <p className={styles.note}>{text.form.note}</p>
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor={`${formId}-name`}>{text.form.name}</label>
            <input type="text" autoComplete="name" {...fieldProps('name')} />
            {renderError('name')}
          </div>
          <div className={styles.field}>
            <label htmlFor={`${formId}-email`}>{text.form.email}</label>
            <input type="email" autoComplete="email" inputMode="email" {...fieldProps('email')} />
            {renderError('email')}
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor={`${formId}-subject`}>{text.form.subject}</label>
          <input type="text" {...fieldProps('subject')} />
        </div>
        <div className={styles.field}>
          <label htmlFor={`${formId}-message`}>{text.form.message}</label>
          <textarea rows={4} {...fieldProps('message')} />
          {renderError('message')}
        </div>
        <button type="submit" className="pill pill-gold">
          <Send size={16} aria-hidden="true" />
          {text.form.send}
        </button>
        <p className={styles.status} role="status" aria-live="polite">
          {sent ? text.form.success : ''}
        </p>
      </form>
    </section>
  )
}
