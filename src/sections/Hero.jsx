import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { LINKS } from '../config'
import { useLang } from '../i18n'
import { Icon, SplitText, useParallax } from '../ui'

// One floating card: scroll parallax (outer) + mouse depth (middle) + idle float (inner).
function FloatItem({ className, heroRef, shift, depth, dur, delay = 0, amp = 10, mx, my, children }) {
  const reduce = useReducedMotion()
  const scrollY = useParallax(heroRef, 0, shift, ['start start', 'end start'])
  const x = useTransform(mx, (v) => (reduce ? 0 : v * depth))
  const y = useTransform(my, (v) => (reduce ? 0 : v * depth))
  return (
    <motion.div className={`fc ${className}`} style={{ y: scrollY }}>
      <motion.div style={{ x, y }}>
        <motion.div
          animate={reduce ? undefined : { y: [0, -amp, 0] }}
          transition={{ duration: dur, delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// A layer that follows scroll (y) and the mouse (x, y) at its own depth.
function Layer({ className, heroRef, shift, depth, mx, my, children }) {
  const reduce = useReducedMotion()
  const scrollY = useParallax(heroRef, 0, shift, ['start start', 'end start'])
  const mxD = useTransform(mx, (v) => (reduce ? 0 : v * depth))
  const myD = useTransform(my, (v) => (reduce ? 0 : v * depth))
  const y = useTransform([scrollY, myD], ([a, b]) => a + b)
  return (
    <motion.div className={className} style={{ x: mxD, y }}>
      {children}
    </motion.div>
  )
}

export default function Hero() {
  const { t } = useLang()
  const c = t.hero.cards
  const ref = useRef(null)

  // Mouse position over the stage, -0.5 .. 0.5, smoothed.
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 70, damping: 16 })
  const my = useSpring(rawY, { stiffness: 70, damping: 16 })
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const yBlob = useParallax(ref, 0, 150, ['start start', 'end start'])
  const common = { heroRef: ref, mx, my }

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="blob blob-a" style={{ y: yBlob }} aria-hidden="true" />

      <div className="hero-copy">
        <motion.span
          className="pill"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t.hero.pill}
        </motion.span>

        <h1>
          <SplitText text={t.hero.title[0]} delay={0.1} immediate />{' '}
          <motion.span
            className="hl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.hero.title[1]}
          </motion.span>
        </h1>

        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          {t.hero.sub}
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
        >
          <a className="btn primary lg shine" href={LINKS.signup}>
            {t.hero.cta1} <Icon name="arrow" size={18} />
          </a>
          <a className="btn ghost lg" href={LINKS.login}>{t.hero.cta2}</a>
        </motion.div>

        <motion.p
          className="athlete-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          {t.hero.athlete} <a href="#app">{t.hero.athleteLink} →</a>
        </motion.p>
      </div>

      <div className="hero-stage" onMouseMove={onMove} onMouseLeave={onLeave}>
        <Layer className="stage-dash-wrap" shift={70} depth={10} {...common}>
          <motion.div
            className="stage-dash browser"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
          >
            <div className="browser-bar">
              <span /><span /><span />
              <em>{t.platform.browserUrl}</em>
            </div>
            <img src="/screens/dashboard.webp" alt="Tableau de bord coach FitOps" width="1440" height="1080" />
          </motion.div>
        </Layer>

        <Layer className="stage-phone phone-b" shift={40} depth={-18} {...common}>
          <img src="/screens/app-dark.webp" alt="App FitOps, vue athlète sombre" width="390" height="844" />
        </Layer>
        <Layer className="stage-phone phone-a" shift={-90} depth={-30} {...common}>
          <img src="/screens/app-light.webp" alt="App FitOps, vue athlète claire" width="390" height="844" />
        </Layer>

        {/* Floating UI cards */}
        <FloatItem className="fc-paid" shift={-40} depth={40} dur={5.4} delay={0.2} {...common}>
          <div className="fcard fcard-row">
            <span className="fdot"><Icon name="tick" size={16} stroke={2.6} /></span>
            <div><b>{c.paid.title}</b><small>{c.paid.text}</small></div>
          </div>
        </FloatItem>

        <FloatItem className="fc-checkin" shift={-60} depth={46} dur={6.2} delay={0.6} amp={12} {...common}>
          <div className="fcard fcard-row">
            <span className="favatar warm"><Icon name="check" size={18} /></span>
            <div><b>{c.checkin.title}</b><small>{c.checkin.text}</small></div>
          </div>
        </FloatItem>

        <FloatItem className="fc-revenue" shift={-30} depth={34} dur={6.8} delay={1} {...common}>
          <div className="fcard">
            <small className="ftitle">{c.revenue.title}</small>
            <div className="frev">
              <b>{c.revenue.value}</b>
              <svg width="64" height="30" viewBox="0 0 64 30" aria-hidden="true">
                <rect x="2" y="18" width="9" height="12" rx="3" />
                <rect x="15" y="14" width="9" height="16" rx="3" />
                <rect x="28" y="16" width="9" height="14" rx="3" />
                <rect x="41" y="9" width="9" height="21" rx="3" />
                <rect x="54" y="2" width="9" height="28" rx="3" className="on" />
              </svg>
            </div>
            <small>{c.revenue.text}</small>
          </div>
        </FloatItem>

        <FloatItem className="fc-request" shift={-70} depth={52} dur={5.8} delay={0.4} amp={12} {...common}>
          <div className="fcard">
            <div className="fcard-row">
              <span className="favatar">NH</span>
              <div><b>{c.request.title}</b><small>{c.request.text}</small></div>
            </div>
            <div className="fbtns">
              <span>{c.request.refuse}</span>
              <span className="go">{c.request.accept}</span>
            </div>
          </div>
        </FloatItem>

        <FloatItem className="fc-streak" shift={-20} depth={28} dur={7} delay={0.8} {...common}>
          <div className="fcard fcard-row">
            <span className="fdot hot"><Icon name="bolt" size={16} stroke={2.2} /></span>
            <div><b>{c.streak.title}</b><small>{c.streak.text}</small></div>
          </div>
        </FloatItem>
      </div>
    </section>
  )
}
