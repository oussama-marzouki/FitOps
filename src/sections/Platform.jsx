import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { useLang } from '../i18n'
import { SectionHead } from '../ui'
import Laptop from './Laptop'
import { AthletesCard, GoalCard, LiveCard, RevenueCard } from './PerfCards'

// Regions of the real dashboard screenshot (percent of the 1440x1080 image), one per point.
const REGIONS = [
  { x: 8.8, y: 10, w: 67.5, h: 18.5 },   // overview KPIs
  { x: 76.7, y: 1.5, w: 22.2, h: 58 },   // "À traiter" column
  { x: 52.3, y: 29.5, w: 23.2, h: 33.5 }, // revenue card
  { x: 8.9, y: 64.5, w: 70, h: 27.5 },   // sessions + activity
]
// Which floating card lights up for each step.
const ACTIVE_CARDS = [['ath'], ['live'], ['rev', 'goal'], ['live']]

// The screen is 7:5 and the image 4:3, so the image is a bit taller than the screen (R > 1).
const R = 0.75 / (5 / 7)
function focusOf(r) {
  const w = r.w / 100
  const h = (r.h / 100) * R
  const cx = (r.x + r.w / 2) / 100
  const cy = ((r.y + r.h / 2) / 100) * R
  const s = Math.min(1.9, 0.86 * Math.min(1 / w, 1 / h))
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
  const tx = clamp((0.5 - cx * s) * 100, 100 - s * 100, 0)
  const ty = clamp((0.5 - cy * s) * 100, 100 - R * s * 100, 0)
  return { s, tx, ty }
}
const FOCI = REGIONS.map(focusOf)

function useWide() {
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1000px) and (min-height: 640px)')
    const on = () => setWide(mq.matches)
    on(); mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return wide
}

export default function Platform() {
  const { t } = useLang()
  const p = t.platform
  const reduce = useReducedMotion()
  const wide = useWide()
  const sticky = wide && !reduce
  const track = useRef(null)
  const [scrollIdx, setScrollIdx] = useState(-1)
  const [manual, setManual] = useState(-1)

  // Scroll position -> active step (sticky desktop only)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!sticky) return
    const i = v < 0.05 ? -1 : Math.min(3, Math.floor(((v - 0.05) / 0.95) * 4))
    setScrollIdx((prev) => (prev === i ? prev : i))
  })
  const idx = sticky ? scrollIdx : manual
  const f = idx >= 0 ? FOCI[idx] : { s: 1, tx: 0, ty: 0 }
  const r = REGIONS[Math.max(idx, 0)]
  const lit = idx >= 0 ? ACTIVE_CARDS[idx] : []
  const dim = (k) => (idx >= 0 && !lit.includes(k) ? ' dim' : lit.includes(k) ? ' lit' : '')

  const float = (dur, amp = 7, delay = 0) =>
    reduce ? {} : { animate: { y: [0, -amp, 0] }, transition: { duration: dur, delay, repeat: Infinity, ease: 'easeInOut' } }

  return (
    <section className="section dark-section platform" id="platform">
      <SectionHead eyebrow={p.eyebrow} title={p.title} sub={p.sub} dark />

      <div className={`pf-track${sticky ? ' is-sticky' : ''}`} ref={track}>
        <div className="pf-sticky">
          <ol className="pf-steps">
            {p.points.map((pt, i) => (
              <li key={pt.title} className={idx === i ? 'on' : ''}>
                <button type="button" onClick={() => !sticky && setManual(manual === i ? -1 : i)} tabIndex={sticky ? -1 : 0}>
                  <span className="pf-num">0{i + 1}</span>
                  <span className="pf-body">
                    <b>{pt.title}</b>
                    <span>{pt.text}</span>
                  </span>
                </button>
              </li>
            ))}
            {sticky && <li className="pf-hint" aria-hidden="true"><i /> {p.tourHint}</li>}
          </ol>

          <div className="pf-stage">
            <div className="pf-device">
              <Laptop>
                <motion.div
                  className="pf-zoom"
                  style={{ originX: 0, originY: 0 }}
                  animate={{ scale: f.s, x: `${f.tx}%`, y: `${f.ty}%` }}
                  transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 0.9 }}
                >
                  <div className="pf-img">
                    <img src="/screens/dashboard.webp" alt="Tableau de bord coach FitOps : vue d’ensemble, colonne À traiter, revenus et séances du jour" width="1440" height="1080" loading="lazy" />
                    <motion.span
                      className="pf-spot"
                      initial={false}
                      animate={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%`, opacity: idx >= 0 ? 1 : 0 }}
                      transition={{ type: 'spring', stiffness: 70, damping: 18 }}
                    />
                  </div>
                </motion.div>
              </Laptop>

              <motion.div className={`pc pc-goal${dim('goal')}`} {...float(6.2, 6, 0.3)}><GoalCard p={p.perf} /></motion.div>
              <motion.div className={`pc pc-ath${dim('ath')}`} {...float(5.6, 8, 0.1)}><AthletesCard p={p.perf} /></motion.div>
              <motion.div className={`pc pc-rev${dim('rev')}`} {...float(6.8, 7, 0.6)}><RevenueCard p={p.perf} /></motion.div>
              <motion.div className={`pc pc-live${dim('live')}`} {...float(7.2, 6, 0.4)}><LiveCard p={p.perf} /></motion.div>
            </div>
            <small className="pf-note">{p.perf.note}</small>
          </div>
        </div>
      </div>
    </section>
  )
}
