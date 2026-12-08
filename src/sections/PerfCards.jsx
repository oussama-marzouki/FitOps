import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { useLang } from '../i18n'

const nf = new Intl.NumberFormat('fr-FR')

// Counts up from 0 once visible. Respects reduced motion.
export function CountUp({ to, duration = 1.6, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView) return
    if (reduce) { setV(to); return }
    const c = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to, duration, reduce])
  return <span ref={ref} className={className}>{nf.format(v).replace(/[\u202f\u00a0]/g, '\u00a0')}</span>
}

const BARS = [55, 70, 42, 80, 68, 100]
const AVATARS = [['NH', '#FBD9CF', '#A8341C'], ['OJ', '#DCE3FF', '#3B47A8'], ['ME', '#FFD9CF', '#B5421F'], ['YB', '#DCE3FF', '#3B47A8'], ['RM', '#E6DAFF', '#5B3BA8']]

export function RevenueCard({ p }) {
  return (
    <div className="pcard">
      <div className="pc-top"><span className="pc-label">{p.revenue}</span><span className="pc-chip">{p.revenueChip}</span></div>
      <div className="pc-big"><CountUp to={3240} /> <small>TND</small></div>
      <div className="pc-bars" aria-hidden="true">
        {BARS.map((h, i) => (
          <motion.i
            key={i}
            className={i === BARS.length - 1 ? 'on' : ''}
            initial={{ height: 4 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>
      <small className="pc-sub">{p.revenueSub}</small>
    </div>
  )
}

export function AthletesCard({ p }) {
  return (
    <div className="pcard">
      <span className="pc-label">{p.athletes}</span>
      <div className="pc-big"><CountUp to={18} /></div>
      <div className="pc-avatars" aria-hidden="true">
        {AVATARS.map(([n, bg, fg], i) => (
          <motion.span
            key={n}
            style={{ background: bg, color: fg }}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.09, type: 'spring', stiffness: 260, damping: 18 }}
          >{n}</motion.span>
        ))}
        <span className="more">+13</span>
      </div>
      <small className="pc-sub">{p.athletesSub}</small>
    </div>
  )
}

export function GoalCard({ p }) {
  const C = 2 * Math.PI * 30
  return (
    <div className="pcard pc-goal-card">
      <svg viewBox="0 0 72 72" width="72" height="72" aria-hidden="true">
        <circle cx="36" cy="36" r="30" className="trk" />
        <motion.circle
          cx="36" cy="36" r="30" className="val" strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          whileInView={{ strokeDashoffset: C * 0.19 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
        <text x="36" y="41" textAnchor="middle">81%</text>
      </svg>
      <div><span className="pc-label">{p.goal}</span><b>{p.goalSub}</b></div>
    </div>
  )
}

export function LiveCard({ p }) {
  const reduce = useReducedMotion()
  const [tick, setTick] = useState(3)
  const n = p.feed.length
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setTick((t) => t + 1), 2800)
    return () => clearInterval(id)
  }, [reduce])
  const rows = [0, 1, 2].map((k) => ({ id: tick - k, i: (((tick - k) % n) + n) % n }))
  return (
    <div className="pcard pc-live-card">
      <div className="pc-top"><span className="pc-label">{p.live}</span><span className="pc-dot" aria-hidden="true" /></div>
      <ul>
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map((r) => (
            <motion.li
              key={r.id}
              layout
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>{p.feed[r.i]}</span><small>{p.ago[r.i]}</small>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}
