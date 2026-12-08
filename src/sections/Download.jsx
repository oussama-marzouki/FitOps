import { LINKS } from '../config'
import { useLang } from '../i18n'
import { Icon, Reveal, SectionHead } from '../ui'

function StoreButton({ href, icon, name, label, soon }) {
  const live = Boolean(href)
  const Tag = live ? 'a' : 'span'
  return (
    <Tag className={`store${live ? '' : ' disabled'}`} href={live ? href : undefined} aria-disabled={!live}>
      <Icon name={icon} size={26} fill />
      <span>
        <small>{live ? label : soon}</small>
        <b>{name}</b>
      </span>
    </Tag>
  )
}

export default function Download() {
  const { t } = useLang()
  const d = t.download
  return (
    <section className="section dark-section" id="download">
      <SectionHead eyebrow={d.eyebrow} title={d.title} sub={d.sub} dark />
      <div className="dl-grid">
        {['athlete', 'coach'].map((side, i) => (
          <Reveal key={side} delay={i * 0.1} className="dl-card">
            <h3>{d[side].title}</h3>
            <p>{d[side].text}</p>
            <div className="stores">
              <StoreButton href={LINKS.appStore} icon="apple" name={d.appStore} label={d.on} soon={d.soon} />
              <StoreButton href={LINKS.playStore} icon="play" name={d.playStore} label={d.get} soon={d.soon} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
