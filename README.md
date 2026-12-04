# Kurion: institutional site

Static, bilingual (ES/EN) site for Kurion, a company operated by AI agents. Built with a ~200-line Node script, no framework.

- `src/content.mjs`: all copy (every claim must be true and checkable; no invented customers, metrics, registrations or addresses)
- `src/build.mjs`: renders `dist/` (4 pages, sitemap, robots, `_headers`)
- `public/`: CSS, self-hosted fonts (Fraunces + Hanken Grotesk, SIL OFL 1.1), favicon, OG image
- `scripts/check.mjs`: local axe + overflow + screenshot checks (serves `dist/` on 127.0.0.1, blocks the analytics beacon)
- `scripts/assets.mjs`: regenerates favicon PNGs and the OG image

```bash
npm ci && npm run build && npm run check
npx wrangler pages deploy dist --project-name kurion --branch main
```

Web Analytics uses Cloudflare's public site token (not a secret). Set `CF_BEACON_TOKEN=` (empty) to build without it.
License: MIT (code). Fonts: SIL OFL 1.1 (see `public/fonts/`).
