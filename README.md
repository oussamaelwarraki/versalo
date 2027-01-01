# Versalo

A static Astro landing page with an English/French product preview and a browser-only demo signup. Use sample details. No lead is stored or sent.

## Local development

Use the Node version in `.node-version`. Run `npm ci` and `npm run dev`. The route is in `src/pages/index.astro`. Edit product copy and preview translations in `src/content.ts`. The shared visual tokens live in `src/styles/global.css`.

## Checks

Run `npm run check`, `npm test`, `npm run build`, `npm run verify` and `npm run preview`. Switch languages with the arrow keys. Try blank fields, an invalid email, then valid sample values. Inspect `window.dataLayer` for one generate_lead event. Repeat on a fresh page using Enter. The form needs JavaScript. The preview works without it.

## Static hosting

Configure `SITE_ORIGIN` with the stable HTTPS production origin, without path or query. Use `npm run release:build` and serve only `dist/`. Local builds default to localhost. The included Wrangler configuration serves static assets on Cloudflare Workers. For an authorized release with Cloudflare credentials use `npm run deploy`. Check canonical and social links on the deployed URL.
