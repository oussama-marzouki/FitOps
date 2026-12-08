import { useLang } from '../i18n'
import { Reveal, SectionHead } from '../ui'

export default function How() {
  const { t } = useLang()
  const h = t.how
  return (
    <section className="section how">
      <SectionHead eyebrow={h.eyebrow} title={h.title} />
      <div className="how-grid">
        {['coach', 'athlete'].map((side, si) => (
          <Reveal key={side} delay={si * 0.1} className={`how-card ${side}`}>
            <span className="pill">{h[side].label}</span>
            <ol>
              {h[side].steps.map((s, i) => (
                <li key={s}>
                  <span className="step">{i + 1}</span>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
