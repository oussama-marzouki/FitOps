import { useLang } from '../i18n'

// Endless marquee of the feature names. Duplicated once so the loop is seamless.
export default function Ticker() {
  const { t } = useLang()
  const items = t.features.items.map((i) => i.title)
  const row = [...items, ...items]
  return (
    <div className="ticker-wrap" aria-hidden="true">
      <div className="ticker">
        <div className="ticker-track">
          {row.map((label, i) => (
            <span key={i}><i />{label}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
