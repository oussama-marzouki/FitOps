import { motion, useReducedMotion } from 'framer-motion'
import { LINKS } from '../config'
import { track } from '../analytics'
import { useLang } from '../i18n'
import { Icon } from '../ui'
import Laptop from './Laptop'
import { AthletesCard, GoalCard } from './PerfCards'

// Editorial hero: giant word behind a laptop showing the real dashboard.
export default function HeroStudio() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const h = t.hero
  const s = h.studio
  const perf = t.platform.perf
  const up = (d) => ({ initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] } })
  const bob = (dur, amp, delay = 0) =>
    reduce ? {} : { animate: { y: [0, -amp, 0] }, transition: { duration: dur, delay, repeat: Infinity, ease: 'easeInOut' } }

  return (
    <section className="hero hs" id="top">
      <div className="hs-top">
        <motion.div className="hs-label" {...up(0.05)}><span>{s.label}</span><i /></motion.div>
        <motion.h1 {...up(0.12)}>
          {h.title[0]}
          <span className="hl">{h.title[1]}</span>
        </motion.h1>
        <motion.div className="hs-side" {...up(0.25)}>
          <p>{h.lead} {h.sub}</p>
          <a className="btn primary lg shine" href={LINKS.signup} onClick={() => { track('hero_cta_primary', { location: 'hero' }); track('signup_click', { location: 'hero' }) }}>
            {h.cta1} <Icon name="arrow" size={18} />
          </a>
          <small>{h.reassure}</small>
        </motion.div>
      </div>

      <motion.ul className="hs-pills" {...up(0.35)}>
        {s.pills.map((p) => <li key={p}>{p}</li>)}
      </motion.ul>

      <div className="hs-stage">
        <span className="hs-giant" aria-hidden="true">FITOPS</span>
        <motion.div className="hs-device" initial={{ opacity: 0, y: 60, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: -3 }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
          <Laptop>
            <img className="hs-shot" src="/screens/dashboard.webp" alt="Tableau de bord coach FitOps" width="1440" height="1080" fetchpriority="high" />
          </Laptop>
        </motion.div>
        <div className="hs-slab" aria-hidden="true" />

        <motion.div className="hs-float hs-f1" {...bob(6, 8)}><AthletesCard p={perf} /></motion.div>
        <motion.div className="hs-float hs-f2" {...bob(7, 7, 0.5)}><GoalCard p={perf} /></motion.div>

        <svg className="hs-arrow a1" viewBox="0 0 120 70" aria-hidden="true"><path d="M4 8 C 30 4, 80 14, 100 56" /><path d="M86 50 L101 58 L106 41" /></svg>
        <span className="hs-note n1">{s.note1}</span>
        <svg className="hs-arrow a2" viewBox="0 0 120 70" aria-hidden="true"><path d="M116 8 C 90 2, 40 20, 22 58" /><path d="M20 40 L21 59 L37 52" /></svg>
        <span className="hs-note n2">{s.note2}</span>
        <small className="hs-sample">{s.sample}</small>
      </div>
    </section>
  )
}
