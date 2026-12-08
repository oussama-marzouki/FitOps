import { LINKS } from '../config'
import { track } from '../analytics'
import { useLang } from '../i18n'
import { Icon, Reveal } from '../ui'

export default function FinalCta() {
  const { t } = useLang()
  return (
    <section className="final">
      <Reveal className="final-card">
        <img className="final-mark" src="/brand/mark-black.svg" alt="" aria-hidden="true" />
        <h2>{t.final.title}</h2>
        <p>{t.final.text}</p>
        <div className="hero-cta">
          <a className="btn dark lg" href={LINKS.signup} onClick={() => track('signup_click', { location: 'final_cta' })}>{t.final.cta} <Icon name="arrow" size={18} /></a>
          <a className="btn ghost-dark lg" href={LINKS.login}>{t.final.cta2}</a>
        </div>
      </Reveal>
    </section>
  )
}
