import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLang } from '../i18n'
import { Icon, Reveal, SectionHead, useParallax } from '../ui'

// Rotating notification toast floating over the phones. Copy from content.js (mobile.toasts).
function Toast({ items }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 3200)
    return () => clearInterval(id)
  }, [items.length, reduce])
  const it = items[i]
  return (
    <div className="m-toast" aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <i /><span><b>{it.t}</b>{it.d}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function AthleteView({ data, toasts }) {
  const ref = useRef(null)
  const yA = useParallax(ref, 50, -50)
  const yB = useParallax(ref, -20, 60)
  return (
    <div className="m-grid" ref={ref}>
      <div className="m-copy">
        <h3>{data.title}</h3>
        <ul className="ticks">
          {data.points.map((p) => (
            <li key={p}><Icon name="tick" size={18} stroke={2.4} />{p}</li>
          ))}
        </ul>
      </div>
      <div className="m-phones">
        <motion.div className="m-phone p1" style={{ y: yA }}>
          <img src="/screens/app-light.webp" alt="App FitOps, accueil athlète" width="390" height="844" loading="lazy" />
        </motion.div>
        <motion.div className="m-phone p2" style={{ y: yB }}>
          <img src="/screens/app-dark.webp" alt="App FitOps, journée de l’athlète" width="390" height="844" loading="lazy" />
        </motion.div>
        <Toast items={toasts} />
      </div>
    </div>
  )
}

// Built from the actions visible in the web dashboard. Not a screenshot of the real coach mobile app.
function CoachView({ data, toasts }) {
  const ref = useRef(null)
  const y = useParallax(ref, 40, -40)
  return (
    <div className="m-grid" ref={ref}>
      <div className="m-copy">
        <h3>{data.title}</h3>
        <ul className="ticks">
          {data.points.map((p) => (
            <li key={p}><Icon name="tick" size={18} stroke={2.4} />{p}</li>
          ))}
        </ul>
      </div>
      <div className="m-phones">
        <motion.div className="m-phone coach-demo" style={{ y }}>
          <div className="demo-screen">
            <img className="demo-logo" src="/brand/lockup.svg" alt="FitOps" height="18" />
            <div className="demo-list">
              {data.demo.map((d, i) => (
                <div className="demo-card" key={d.tag}>
                  <span className={`demo-tag t${i}`}>{d.tag}</span>
                  <p>{d.text}</p>
                  <div className="demo-actions">
                    {d.actions.map((a, j) => (
                      <button key={a} tabIndex={-1} className={j === d.actions.length - 1 ? 'go' : ''}>{a}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
        <Toast items={toasts} />
        <span className="demo-label">{data.demoLabel}</span>
      </div>
    </div>
  )
}

export default function MobileApp() {
  const { t } = useLang()
  const m = t.mobile
  const [tab, setTab] = useState('athlete')

  return (
    <section className="section" id="app">
      <SectionHead eyebrow={m.eyebrow} title={m.title} sub={m.sub} />

      <Reveal className="tabs" role="tablist">
        {['athlete', 'coach'].map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            className={tab === k ? 'on' : ''}
            onClick={() => setTab(k)}
          >
            {m.tabs[k]}
          </button>
        ))}
      </Reveal>

      <div className="m-panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {tab === 'athlete' ? <AthleteView data={m.athlete} toasts={m.toasts.athlete} /> : <CoachView data={m.coach} toasts={m.toasts.coach} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
