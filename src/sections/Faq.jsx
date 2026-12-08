import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { track } from '../analytics'
import { useLang } from '../i18n'
import { Icon, Reveal, SectionHead } from '../ui'

export default function Faq() {
  const { t } = useLang()
  const f = t.faq
  const [open, setOpen] = useState(0)
  return (
    <section className="section faq" id="faq">
      <SectionHead eyebrow={f.eyebrow} title={f.title} />
      <Reveal className="faq-list">
        {f.items.map((it, i) => {
          const isOpen = open === i
          return (
            <div key={it.q} className={`faq-item${isOpen ? ' open' : ''}`}>
              <button onClick={() => { setOpen(isOpen ? -1 : i); track('faq_interaction', { question: it.q, open: !isOpen }) }} aria-expanded={isOpen}>
                <span>{it.q}</span>
                <Icon name="plus" size={20} stroke={2.2} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="faq-a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{it.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}
