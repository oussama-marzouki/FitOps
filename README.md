# FitOps landing page

React + Vite + Framer Motion (scroll parallax, reveals, tilt, accordion). French by default, English toggle in the nav.

## Run

```
npm install
npm run dev      # local preview
npm run build    # production build into /dist
```

## What to edit

| File | What it controls |
| --- | --- |
| `src/config.js` | Login and signup URLs, App Store / Google Play links (empty = "Coming soon"), contact email, **pricing plans and numbers** |
| `src/content.js` | All copy, French and English |
| `src/styles.css` | Colors (FitOps brand tokens at the top), layout |
| `public/screens/` | Product screenshots (replace with new ones, same file names) |
| `public/brand/` | Logo SVGs |

## Before launch

- Pricing in `src/config.js` is placeholder. Set `PRICING_IS_PLACEHOLDER = false` once final.
- Replace the `#` links in `LINKS` with real URLs.
- The "Coach" tab in the mobile section uses a built illustration (no real coach mobile screenshot yet).
- Confirm the contact email.
