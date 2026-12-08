// ─────────────────────────────────────────────────────────────
// FitOps landing page — edit these values, nothing else needs touching.
// ─────────────────────────────────────────────────────────────

// Where the buttons go. Replace the "#" values with the real URLs.
export const LINKS = {
  login: '#',          // coach login (e.g. https://app.fitops.tn/login)
  signup: '#',         // "Start for free" for new coaches (e.g. https://app.fitops.tn/signup)
  appStore: '',        // App Store URL. Leave empty to show "Coming soon".
  playStore: '',       // Google Play URL. Leave empty to show "Coming soon".
  contactEmail: 'contact@fitops.tn', // placeholder: confirm before launch
  terms: '',           // Terms of service URL. Leave empty to hide the link.
  privacy: '',         // Privacy policy URL. Leave empty to hide the link.
}

// Social network links shown in the footer. Leave empty to hide. Example:
// { label: 'Instagram', url: 'https://instagram.com/fitops' }
export const SOCIALS = []

// REAL testimonials only. Leave empty and the "social proof" section stays hidden in production.
// { name: 'Prénom Nom', role: 'Coach, Tunis', quote: '…', photo: '/proof/name.jpg' (optional) }
export const TESTIMONIALS = []
// REAL usage figures only, e.g. { value: '120', label: 'coachs actifs' }. Leave empty to hide.
export const PROOF_STATS = []

// Pricing. Numbers below are final (confirmed by the founder). Edit here only.
// Set to true to show an "indicative prices" badge again.
export const PRICING_IS_PLACEHOLDER = false
export const CURRENCY = 'TND'

// Paying yearly = this many months offered (annual price = (12 - months) x monthly price).
export const FREE_MONTHS_YEARLY = 2

// price: monthly price, 0 = free. clients: max active clients, null = unlimited.
// marketplace: appears on the marketplace for athletes looking for a coach.
export const PLANS = [
  { id: 'free', price: 0, clients: 3, marketplace: false, featured: false },
  { id: 'essential', price: 40, clients: 5, marketplace: true, featured: false },
  { id: 'pro', price: 80, clients: 10, marketplace: true, featured: true },
  { id: 'unlimited', price: 150, clients: null, marketplace: true, featured: false },
]
