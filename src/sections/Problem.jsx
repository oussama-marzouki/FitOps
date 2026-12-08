import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../i18n'
import { Icon, Reveal, SectionHead } from '../ui'

// Scattered start positions (percent of the scene) for up to 7 chips, and a tilt for each.
const SCATTER = [
  { x: -42, y: -34, r: -9 }, { x: 38, y: -38, r: 7 }, { x: -48, y: 8, r: 6 },
  { x: 46, y: 4, r: -7 }, { x: -30, y: 38, r: -5 }, { x: 30, y: 40, r: 8 }, { x: 0, y: -46, r: 4 },
]

function Chip({ label, i, progress, still }) {
  const s = SCATTER[i % SCATTER.length]
  const x = useTransform(progress, [0, 0.7], [`${s.x}cqw`, '0cqw'])
  const y = useTransform(progress, [0, 0.7], [`${s.y}cqh`, '0cqh'])
  const rot = useTransform(progress, [0, 0.7], [s.r, 0])
  const op = useTransform(progress, [0, 0.35, 0.72, 0.85], [1, 1, 0.9, 0])
  const sc = useTransform(progress, [0.5, 0.85], [1, 0.4])
  return (
    <motion.span
      className="conv-chip"
      style={still ? { left: `${50 + s.x}%`, top: `${50 + s.y}%`, rotate: s.r } : { x, y, rotate: rot, opacity: op, scale: sc }}
    >
      {label}
    </motion.span>
  )
}

// Scroll-driven scene: scattered tools drift into one FitOps card.
function Converge({ p }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'center 45%'] })
  const hubScale = useTransform(scrollYProgress, [0.45, 0.95], [0.9, 1])
  const hubOp = useTransform(scrollYProgress, [0.4, 0.8], [0.35, 1])
  return (
    <div className="conv" ref={ref} aria-hidden="true">
      <div className="conv-scene">
        {p.chips.map((c, i) => <Chip key={c} label={c} i={i} progress={scrollYProgress} still={reduce} />)}
        <motion.div className="conv-hub" style={reduce ? {} : { scale: hubScale, opacity: hubOp }}>
          <img src="/brand/lockup.svg" alt="" height="22" />
          <ul>
            {p.hub.map((h) => (
              <li key={h}><Icon name="tick" size={14} stroke={2.8} />{h}</li>
            ))}
          </ul>
        </motion.div>
      </div>
      <p className="conv-cap">{p.scene}</p>
    </div>
  )
}

// Problem → solution pairs. Copy lives in content.js (problem.items).
export default function Problem() {
  const { t } = useLang()
  const p = t.problem
  return (
    <section className="section problem" id="why">
      <SectionHead eyebrow={p.eyebrow} title={p.title} sub={p.sub} />
      <Converge p={p} />
      <div className="prob-list">
        <div className="prob-cols" aria-hidden="true">
          <span>{p.before}</span>
          <span>{p.after}</span>
        </div>
        {p.items.map((it, i) => (
          <Reveal key={it.before} delay={i * 0.07} className="prob-row">
            <div className="prob-before">
              <span className="prob-tag">{p.before}</span>
              <Icon name="close" size={18} stroke={2.4} />
              <p>{it.before}</p>
            </div>
            <div className="prob-after">
              <span className="prob-tag">{p.after}</span>
              <Icon name="tick" size={18} stroke={2.6} />
              <p>{it.after}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
