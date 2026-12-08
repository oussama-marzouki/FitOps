import { useLang } from '../i18n'
import { Icon, Reveal } from '../ui'

export default function Strip() {
  const { t } = useLang()
  return (
    <section className="strip">
      {t.strip.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.08} className="strip-item">
          <span className="ico"><Icon name={s.icon} /></span>
          <div>
            <b>{s.title}</b>
            <p>{s.text}</p>
          </div>
        </Reveal>
      ))}
    </section>
  )
}
