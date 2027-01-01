# Versalo

A static Astro landing page with an English/French product preview and a browser-only demo signup. Use sample details. No lead is stored or sent.

## Local development

Use the Node version in `.node-version`. Run `npm ci` and `npm run dev`. The route is in `src/pages/index.astro`. Edit product copy and preview translations in `src/content.ts`. The shared visual tokens live in `src/styles/global.css`.

## Checks

Run `npm run check`, `npm test`, `npm run build`, `npm run verify` and `npm run preview`. Switch languages with the arrow keys. Try blank fields, an invalid email, then valid sample values. Inspect `window.dataLayer` for one generate_lead event. Repeat on a fresh page using Enter. The form needs JavaScript. The preview works without it.

## GitHub Pages

[View Versalo](https://oussamaelwarraki.github.io/versalo/)

GitHub Actions runs the type check, unit tests, build, HTML checks and Chrome smoke tests on pull requests and main. Only a verified main build can deploy. Set the Pages source to GitHub Actions. No deployment token is needed.

The workflow sets `SITE_ORIGIN` to the HTTPS origin and `SITE_BASE` to the repository path, including both slashes. For a local rehearsal use `SITE_ORIGIN=https://oussamaelwarraki.github.io SITE_BASE=/versalo/ npm run release:build` and serve `dist/` at that path. Run `node scripts/browser.mjs http://localhost:4321/versalo/` with Chrome installed and the preview running.

## Styling

- Edit shared colors, type, spacing, radii and shadows in `src/styles/tokens/`. The global entry imports these files, a reset, the container and accessibility utilities.
- `MainLayout.astro` owns the document and page shell. `Hero.astro`, the pricing form, storefront preview and benefits own their responsive layouts. Start with the phone layout and add wider rules as needed.
- Use the scoped `ui/TextField.astro` and `ui/Button.astro` components for controls. Keep validation and event handling in the parent form.
- Run `npm run check` for Astro and Stylelint. The build verifier limits the landing page to 16 KiB of uncompressed inline and linked CSS. Astro chooses when to inline small stylesheets.
