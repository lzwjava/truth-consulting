# Truth Consulting 求真咨询 — website

A one-page, bilingual (English / 中文) site for Truth Consulting.
Static files only — no build step, no dependencies, no server code.

```
index.html          markup (English is the default text in the HTML)
assets/styles.css   styles (light + dark, responsive)
assets/app.js       Chinese copy, the problem list, prices, language switch
favicon.svg
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Drop the folder on any static host: GitHub Pages, Netlify, Cloudflare Pages,
Vercel, S3, or a plain Nginx directory. Nothing to compile.

- GitHub Pages: push to a repo, then Settings → Pages → deploy from branch root.

### Automatic deploy (Cloudflare Workers)

`.github/workflows/deploy.yml` deploys the site on every push to `main`:
it copies the public files into `dist/` and runs `wrangler deploy`
(see `wrangler.jsonc`). Needs the `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID` secrets in the GitHub `prod` environment.

## What it does

- **Bilingual** — `EN` / `中文` switch in the header. Choice is remembered in
  `localStorage`; first visit follows the browser language.
- **Vivid but light** — ticket-style price card, scrolling question ticker,
  menu-style price list, expandable question cards.
- **Accessible** — semantic landmarks, skip link, focus rings, `aria-pressed`
  on the language switch, `prefers-reduced-motion` respected, content never
  hidden behind a scroll animation.
- **Dark mode** — follows the system preference, no toggle needed.
- **No JavaScript?** The English page still reads end to end; only the list
  rendering and the language switch need it.

## Editing copy

| What | Where |
| --- | --- |
| Chinese text of headlines, buttons, notes | `ZH` object in `assets/app.js` |
| English text of the same | the HTML itself (`data-i18n` attributes) |
| Questions in the counter list | `CATEGORIES` in `assets/app.js` |
| Prices | `PRICES` — `price` (CNY, the real charge) + `usd` (approximate, only rendered on the English page) |
| The "chatbot vs us" table | `COMPARE` |
| "Why us" cards | `WHY` |
| Steps, scope, bio | `STEPS`, `SCOPE`, `WHO` |
| Free resources strip (blog, YouTube, Weibo, GitHub, DeepWiki) | `FREE` |
| Ticker items | `TICKER` |

Every list item is `{ en: '…', zh: '…' }` — change both sides and reload.

## Contacts used on the page

- WeChat `lzwjava`
- WhatsApp `https://wa.me/8613261630925`
- Phone `+86 132 6163 0925` (`tel:+8613261630925`)
- Email `lzwjava@gmail.com`

Source text: `jekyll-ai-blog/original/2026-11-29-truth-consulting-en.md`.
