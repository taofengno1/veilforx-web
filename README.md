# Veil for X — Official Website (`veilforx.xyz`)

Static landing page and privacy policy site for **Veil for X — Media Hider** ([`taofengno1/x-media-hider`](https://github.com/taofengno1/x-media-hider)).

## Features

- Zero-dependency static site (pure HTML / CSS / JS) built for instant deployment on **Cloudflare Pages**.
- Interactive X timeline simulator with live **Blur / Solid / Off** modes, **Lights Out / Dim / Light** X theme matching, per-post reveal/re-hide, and real `Alt + Shift + H` shortcut support.
- Dedicated Privacy Policy page at `/privacy` (`https://veilforx.xyz/privacy`).

## Configure Chrome Web Store Link

Update `CHROME_WEB_STORE_URL` at the top of `app.js`:

```js
const CONFIG = {
  CHROME_WEB_STORE_URL: "https://chromewebstore.google.com/detail/veil-for-x/<YOUR_ID>",
  GITHUB_REPO_URL: "https://github.com/taofengno1/x-media-hider",
};
```

## Local Preview

```bash
python3 -m http.server 8788
```

Then visit `http://localhost:8788`.

## Deploy on Cloudflare Pages

1. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `taofengno1/veilforx-web`.
3. Build settings:
   - **Framework preset**: `None`
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/`
4. Under **Custom domains**, add `veilforx.xyz` (and optionally `www.veilforx.xyz`).
