import { motion, useReducedMotion } from 'framer-motion'
import { LINKS } from '../config'
import { track } from '../analytics'
import { useLang } from '../i18n'
import { Icon, SplitText } from '../ui'

export default function HeroBento() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const h = t.hero
  const b = h.bento

  const enter = (i) => ({
    initial: { opacity: 0, y: 34, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.75, delay: 0.25 + i * 0.09, ease: [0.22, 1, 0.36, 1] },
  })
  const bob = (dur, amp = 6, delay = 0) =>
    reduce
      ? {}
      : { animate: { y: [0, -amp, 0] }, transition: { duration: dur, delay, repeat: Infinity, ease: 'easeInOut' } }

  return (
    <section className="hero hero-bento" id="top">
      <div className="hb-panel">
        <div className="hb-copy">
          <motion.span className="pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {h.pill}
          </motion.span>

          <h1>
            <SplitText text={h.title[0]} delay={0.1} immediate />{' '}
            <motion.span
              className="hl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {h.title[1]}
            </motion.span>
          </h1>

          <motion.p className="hb-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}>
            {h.lead}
          </motion.p>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55 }}>
            {h.sub}
          </motion.p>

          <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
            <a
              className="btn primary lg shine"
              href={LINKS.signup}
              onClick={() => { track('hero_cta_primary', { location: 'hero' }); track('signup_click', { location: 'hero' }) }}
            >
              {h.cta1} <Icon name="arrow" size={18} />
            </a>
            <a className="btn ghost lg" href="#features" onClick={() => track('hero_cta_secondary', { location: 'hero' })}>{h.cta2}</a>
          </motion.div>

          <motion.p className="reassure" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.75 }}>
            <Icon name="tick" size={16} stroke={2.6} /> {h.reassure}
          </motion.p>

          <motion.p className="athlete-line" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.85 }}>
            {h.athlete} <a href="#app">{h.athleteLink} →</a>
          </motion.p>
        </div>

        <div className="hb-grid">
          {/* A — phone */}
          <motion.div className="bt bt-phone" {...enter(0)}>
            <motion.div className="bt-fill" {...bob(6.5, 5)}>
              <div className="bt-screen">
                <img src="/screens/app-light.webp" alt="App FitOps, vue athlète" width="390" height="844" />
              </div>
              <div className="bt-chips">
                {b.chips.map((c, i) => (
                  <span key={c} className={i === 0 ? 'on' : ''}>{c}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* B — headline */}
          <motion.div className="bt bt-head" {...enter(1)}>
            <h3>{b.headline}</h3>
          </motion.div>

          {/* C — mobile app */}
          <motion.a className="bt bt-app" href="#app" {...enter(2)}>
            <span className="bt-tag">{b.appTag}</span>
            <span className="bt-badges" aria-hidden="true">
              <i><Icon name="phone" size={16} /></i>
              <i><Icon name="bolt" size={16} /></i>
            </span>
            <h3>{b.appTitle}</h3>
            <span className="bt-arrow" aria-hidden="true"><Icon name="arrow" size={18} /></span>
          </motion.a>

          {/* D — dashboard */}
          <motion.div className="bt bt-dash" {...enter(3)}>
            <h3>{b.calTitle}</h3>
            <motion.div className="bt-browser" {...bob(7.2, 6, 0.4)}>
              <img src="/screens/dashboard.webp" alt="Tableau de bord coach FitOps" width="1440" height="1080" />
            </motion.div>
            <div className="bt-note">
              <b>{b.calCard.title}</b>
              <small>{b.calCard.text}</small>
            </div>
          </motion.div>

          {/* E — discipline */}
          <motion.div className="bt bt-ring" {...enter(4)}>
            <div className="bt-ring-top">
              <h3>{b.ringLabel}</h3>
              <svg className="ring" viewBox="0 0 64 64" width="64" height="64" aria-label="80 %">
                <circle cx="32" cy="32" r="27" className="trk" />
                <motion.circle
                  cx="32" cy="32" r="27" className="val"
                  strokeDasharray="169.6"
                  initial={{ strokeDashoffset: 169.6 }}
                  animate={{ strokeDashoffset: 169.6 * 0.2 }}
                  transition={{ duration: 1.4, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
                <text x="32" y="37" textAnchor="middle">80%</text>
              </svg>
            </div>
            <div>
              <span className="bt-tag dark">{b.ringWeek}</span>
              <p className="bt-big"><b>{b.ringBig}</b> {b.ringUnit}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
