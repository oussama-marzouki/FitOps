import { motion, useReducedMotion } from 'framer-motion'
import { useLang } from '../i18n'
import { Icon, Reveal } from '../ui'

// Dark editorial panel (studio skin): headline, phone screenshot with floating chips, real facts.
export default function Showcase() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const s = t.showcase
  const bob = (dur, amp, delay = 0) =>
    reduce ? {} : { animate: { y: [0, -amp, 0] }, transition: { duration: dur, delay, repeat: Infinity, ease: 'easeInOut' } }
  return (
    <section className="showcase">
      <Reveal className="sc-panel">
        <div className="sc-copy">
          <span className="sc-eyebrow"><i />{s.eyebrow}</span>
          <h2>{s.title[0]}<br /><span className="hl">{s.title[1]}</span></h2>
          <p>{s.text}</p>
          <a className="btn light lg" href="#features">{s.cta} <Icon name="arrow" size={16} /></a>
        </div>

        <div className="sc-visual">
          <div className="sc-frame">
            <img src="/screens/app-light.webp" alt="App FitOps, accueil athlète" width="390" height="844" loading="lazy" />
          </div>
          <motion.div className="sc-chip c1" {...bob(5.5, 7)}><span className="dot" /><b>{s.chipA.t}</b><small>{s.chipA.d}</small></motion.div>
          <motion.div className="sc-chip c2" {...bob(6.5, 6, 0.6)}><span className="dot" /><b>{s.chipB.t}</b><small>{s.chipB.d}</small></motion.div>
        </div>

        <div className="sc-side">
          <p>{s.intro}</p>
          <ul>
            {s.facts.map((f) => (
              <li key={f.k}><span className="ring"><Icon name="tick" size={16} stroke={2.6} /></span><div><b>{f.k}</b><small>{f.v}</small></div></li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
