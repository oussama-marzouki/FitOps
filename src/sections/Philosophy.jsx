import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '../i18n'
import { Reveal, SectionHead, useParallax } from '../ui'

export default function Philosophy() {
  const { t } = useLang()
  const p = t.philosophy
  const ref = useRef(null)
  const y1 = useParallax(ref, -60, 60)
  const y2 = useParallax(ref, 40, -80)

  return (
    <section className="section philosophy" ref={ref}>
      <motion.img className="bg-mark m1" src="/brand/mark-green.svg" alt="" aria-hidden="true" style={{ y: y1 }} />
      <motion.img className="bg-mark m2" src="/brand/mark-black.svg" alt="" aria-hidden="true" style={{ y: y2 }} />
      <SectionHead eyebrow={p.eyebrow} title={p.title} />
      <div className="phil-grid">
        {p.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08} className="phil-item">
            <span className="num">0{i + 1}</span>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
