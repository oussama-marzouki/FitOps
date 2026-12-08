// Tiny, dependency-free event helper. It does NOTHING unless an analytics tool is already
// loaded on the page (Google Tag Manager dataLayer, gtag, Plausible or Meta Pixel).
// No credentials live here. Add your tool's snippet to index.html when you're ready.
export function track(event, params = {}) {
  try {
    if (typeof window === 'undefined') return
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...params })
    if (typeof window.gtag === 'function') window.gtag('event', event, params)
    if (typeof window.plausible === 'function') window.plausible(event, { props: params })
    if (typeof window.fbq === 'function') window.fbq('trackCustom', event, params)
    if (import.meta.env.DEV) console.debug('[track]', event, params)
  } catch { /* never break the page for analytics */ }
}
// Events fired: hero_cta_primary, hero_cta_secondary, signup_click (any "create account" link, with
// `location`), pricing_plan_cta (plan, billing), pricing_billing_toggle, faq_interaction (question, open).
