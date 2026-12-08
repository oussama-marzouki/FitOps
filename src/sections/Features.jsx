import { motion } from 'framer-motion'
import { useLang } from '../i18n'
import { CountUp } from './PerfCards'
import { Icon, SectionHead, TiltCard } from '../ui'

// Card sizes/themes on the bento grid (desktop). Order matches content.features.items.
const LAYOUT = {
  athletes: 'span-5 volt',
  builder: 'span-7 dark',
  checkins: 'span-7',
  payments: 'span-5 dark',
  market: 'span-3 volt',
  nutrition: 'span-3',
  messages: 'span-3 dark',
  presets: 'span-3',
}

// Small animated visual per card (decorative, no invented figures).
function Visual({ id }) {
  const v = { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] } }
  if (id === 'athletes') return (
    <div className="fv fv-av" aria-hidden="true">
      {['NH', 'OJ', 'ME', 'YB', 'RM', 'LT'].map((n, i) => (
        <motion.span key={n} initial={{ opacity: 0, scale: 0.5, x: -10 }} whileInView={{ opacity: 1, scale: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.08, type: 'spring', stiffness: 260, damping: 18 }}>{n}</motion.span>
      ))}
    </div>
  )
  if (id === 'checkins') return (
    <svg className="fv fv-line" viewBox="0 0 220 50" aria-hidden="true">
      <motion.path d="M2 38 C 22 36, 30 20, 52 24 S 90 40, 112 26 S 156 6, 178 14 S 208 8, 218 4" fill="none" strokeWidth="3" strokeLinecap="round" {...v} />
    </svg>
  )
  if (id === 'payments') return (
    <div className="fv fv-pay" aria-hidden="true">
      <b><CountUp to={3240} /> <small>TND</small></b>
      <div>{[40, 62, 48, 78, 66, 100].map((h, i) => (
        <motion.i key={i} initial={{ height: 4 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
      ))}</div>
    </div>
  )
  if (id === 'market') return <div className="fv fv-pulse" aria-hidden="true"><i /><i /><i /></div>
  return null
}

export default function Features() {
  const { t } = useLang()
  const f = t.features
  return (
    <section className="section" id="features">
      <SectionHead eyebrow={f.eyebrow} title={f.title} sub={f.sub} />
      <div className="bento">
        {f.items.map((it, i) => (
          <TiltCard key={it.id} delay={(i % 3) * 0.08} className={`card ${LAYOUT[it.id]}`}>
            <span className="ico"><Icon name={it.icon} /></span>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
            <Visual id={it.id} />
            {it.chips && (
              <div className="chips">
                {it.chips.map((c) => <span key={c}>{c}</span>)}
              </div>
            )}
          </TiltCard>
        ))}
      </div>
    </section>
  )
}
