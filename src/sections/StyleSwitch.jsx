// Comparison helper. Only shows with ?compare=1 (remembered for the tab). Not part of the public page.
const OPTS = [['studio', 'Studio'], ['bento', 'Bento'], ['classic', 'Classic']]
export default function StyleSwitch() {
  let on = false
  try {
    if (new URLSearchParams(location.search).get('compare')) sessionStorage.setItem('fitops-compare', '1')
    on = sessionStorage.getItem('fitops-compare') === '1'
  } catch (e) {}
  if (!on) return null
  const cur = document.documentElement.dataset.skin
  const pick = (k) => { try { localStorage.setItem('fitops-style', k) } catch (e) {} location.reload() }
  return (
    <div className="style-switch" role="group" aria-label="Style">
      {OPTS.map(([k, l]) => <button key={k} className={cur === k ? 'on' : ''} onClick={() => pick(k)}>{l}</button>)}
    </div>
  )
}
