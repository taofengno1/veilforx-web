# Veil for X — Official Website (`veilforx.xyz`)

Static landing page and privacy policy site for **Veil for X — Media Hider** ([`taofengno1/x-media-hider`](https://github.com/taofengno1/x-media-hider)), deployed to Cloudflare Workers Static Assets at **`https://veilforx.xyz`**.

## Structure

- `public/` — Static site files (`index.html`, `privacy.html`, `404.html`, `styles.css`, `app.js`, `_headers`, `robots.txt`, `sitemap.xml`, `assets/`).
- `cloudflare.config.ts` — Cloudflare CLI deployment config binding `veilforx.xyz` and `www.veilforx.xyz`.

## Local Preview

```bash
python3 -m http.server 8788 --directory public
```

Then visit `http://localhost:8788`.

## Deploy

```bash
npm run deploy
# or: cf deploy public
```
