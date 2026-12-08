import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LINKS } from '../config'
import { track } from '../analytics'
import { useLang } from '../i18n'
import { Icon } from '../ui'

// Phone-only bar: appears after the hero, hides while the final CTA / footer is on screen.
export default function StickyCta() {
  const { t } = useLang()
  const [past, setPast] = useState(false)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 640)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const targets = [...document.querySelectorAll('.final, .footer, #pricing')]
    const seen = new Set()
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      setAtEnd(seen.size > 0)
    }, { threshold: 0.25 })
    targets.forEach((el) => io.observe(el))
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <AnimatePresence>
      {past && !atEnd && (
        <motion.div
          className="sticky-cta"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="btn primary shine" href={LINKS.signup} onClick={() => track('signup_click', { location: 'sticky_mobile' })}>
            {t.hero.cta1} <Icon name="arrow" size={18} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
