import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LINKS } from '../config'
import { track } from '../analytics'
import { useLang } from '../i18n'
import { useTheme } from '../theme'
import { Icon } from '../ui'

export default function Nav() {
  const { t, lang, setLang } = useLang()
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 12); setOpen(false) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['features', '#features'],
    ['platform', '#platform'],
    ['app', '#app'],
    ['pricing', '#pricing'],
    ['faq', '#faq'],
  ]

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="brand" aria-label="FitOps">
          <img src={theme === 'dark' ? '/brand/lockup.svg' : '/brand/lockup-ink.svg'} alt="FitOps" height="24" />
        </a>

        <nav className="nav-links" aria-label="Principal">
          {links.map(([k, href]) => (
            <a key={k} href={href}>{t.nav[k]}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggle} aria-label={t.nav.theme} title={t.nav.theme}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -80, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 80, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.22 }}
                style={{ display: 'grid' }}
              >
                <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
              </motion.span>
            </AnimatePresence>
          </button>
          <div className="lang" role="group" aria-label={t.langLabel}>
            <button className={lang === 'fr' ? 'on' : ''} onClick={() => setLang('fr')}>FR</button>
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
          <a className="btn ghost sm hide-sm" href={LINKS.login}>{t.nav.login}</a>
          <a className="btn primary sm" href={LINKS.signup} onClick={() => track('signup_click', { location: 'nav' })}>{t.nav.start}</a>
          <button className="burger" onClick={() => setOpen(!open)} aria-label={t.nav.menu} aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          {links.map(([k, href]) => (
            <a key={k} href={href} onClick={() => setOpen(false)}>{t.nav[k]}</a>
          ))}
          <a href={LINKS.login} className="btn ghost">{t.nav.login}</a>
          <a href={LINKS.signup} className="btn primary" onClick={() => setOpen(false)}>{t.nav.start}</a>
        </div>
      )}
    </header>
  )
}
