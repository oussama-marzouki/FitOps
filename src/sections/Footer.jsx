import { LINKS, SOCIALS } from '../config'
import { useLang } from '../i18n'

export default function Footer() {
  const { t } = useLang()
  const f = t.footer
  const year = new Date().getFullYear()
  // Legal links and social networks only appear once real URLs are set in config.js.
  const legal = [[f.terms, LINKS.terms], [f.privacy, LINKS.privacy]].filter(([, url]) => url)
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <img src="/brand/lockup.svg" alt="FitOps" height="26" />
          <p className="tag">{f.tagline}</p>
        </div>
        <nav aria-label={f.product}>
          <span className="eyebrow-s">{f.product}</span>
          <a href="#features">{t.nav.features}</a>
          <a href="#platform">{t.nav.platform}</a>
          <a href="#app">{t.nav.app}</a>
          <a href="#pricing">{t.nav.pricing}</a>
          <a href="#faq">{t.nav.faq}</a>
        </nav>
        <div className="footer-col">
          <div>
            <span className="eyebrow-s">{f.contact}</span>
            <a href={`mailto:${LINKS.contactEmail}`}>{LINKS.contactEmail}</a>
          </div>
          {SOCIALS.length > 0 && (
            <div>
              <span className="eyebrow-s">{f.social}</span>
              {SOCIALS.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
              ))}
            </div>
          )}
          {legal.length > 0 && (
            <div>
              <span className="eyebrow-s">{f.legal}</span>
              {legal.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
            </div>
          )}
        </div>
      </div>
      <p className="copy">© {year} FitOps. {f.rights}</p>
      <div className="footer-mark" aria-hidden="true">
        <img src="/brand/lockup.svg" alt="" />
      </div>
    </footer>
  )
}
