import { PROOF_STATS, TESTIMONIALS } from '../config'
import { useLang } from '../i18n'
import { Reveal, SectionHead } from '../ui'

// Social proof. Shows ONLY real content from config.js.
// With nothing configured it is hidden in production; `npm run dev` shows a clearly labelled preview
// so you can see the layout. Never put invented testimonials, photos, ratings or numbers here.
const PREVIEW = [
  { name: 'Prénom Nom', role: 'Coach · Ville', quote: 'Citation d’un vrai coach à ajouter ici.' },
  { name: 'Prénom Nom', role: 'Coach · Ville', quote: 'Citation d’un vrai coach à ajouter ici.' },
  { name: 'Prénom Nom', role: 'Coach · Ville', quote: 'Citation d’un vrai coach à ajouter ici.' },
]

export default function Testimonials() {
  const { t } = useLang()
  const p = t.proof
  const real = TESTIMONIALS.length > 0
  const preview = !real && import.meta.env.DEV
  if (!real && !preview && PROOF_STATS.length === 0) return null
  const items = real ? TESTIMONIALS : preview ? PREVIEW : []

  return (
    <section className="section proof" id="proof">
      <SectionHead eyebrow={p.eyebrow} title={p.title} />
      {preview && <p className="proof-dev">{p.devNote}</p>}

      {PROOF_STATS.length > 0 && (
        <div className="proof-stats">
          {PROOF_STATS.map((s) => (
            <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="proof-grid">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.08} className={`quote${preview ? ' is-preview' : ''}`}>
              <blockquote>“{it.quote}”</blockquote>
              <figcaption>
                {it.photo ? (
                  <img src={it.photo} alt={it.name} width="48" height="48" loading="lazy" />
                ) : (
                  <span className="quote-ph" aria-hidden="true" />
                )}
                <span><b>{it.name}</b><small>{it.role}</small></span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
