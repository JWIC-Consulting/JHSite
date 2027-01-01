# promote-site

Landing page selling Microsoft Dynamics 365 Business Central localization for Thai businesses (JWIC Consulting, single page, TH/EN).

- **Live: https://www.jwicconsulting.com/** — GitHub Pages deploys on every push to `main` (repo JWIC-Consulting/JHSite, **public**). Never delete `CNAME` at the root, or the custom domain breaks.
- `dynamics-365-sales/index.html` = the Dynamics 365 Sales page (TH/EN, own `I18N` at the end of its page script, own navy look, DESIGN.md "Dynamics 365 Sales Page"). Its bar, contact block, footer, `:root` and festival pieces (CSS, the Christmas template, SEASONS script) and the script block `ui กลาง` (rolling figures, dialogs, TH/EN) are copies of the homepage's: a change there is made in both files.
- One file: `index.html` — all HTML + CSS inline, no build step, no dependencies (`poster.html` = A4 poster, printed to PDF).
- Run / screenshot / test: skill `/run-promote-site`.
- Contact: phone/LINE 084-148-7480 (Jirapat Wichayapong — Sun) · e-mail **`jirapat@jwicconsulting.com`** (domain mailbox on Microsoft 365, replaced `jirapat.wi@outlook.co.th` on 20 Nov 2026) in every file of this repo (page, JSON-LD, articles, print pages, llms.txt, PRODUCT.md), never mixed with the old Outlook addresses — schema and Google Business Profile should match. The LINE QR code in `#contact` (`img/line-qr.svg`) is an image of the button's link, so grep cannot find it: a new LINE ID means remaking it with `D:\Riposte\qr.cjs`.
- Microsoft AI Cloud Partner Program member, Partner ID 7195914: shown in the hero (`.hero-partner`), `#about` (`.partner-program`) and the footer legal line. Text only — no Microsoft logo unless the official member badge is downloaded from Partner Center.
- Read PRODUCT.md before changing prices, feature claims, proof or credentials, page copy or the CSP: it holds what may be claimed and what needs the owner's approval.
- Style: before changing layout, CSS or a component, read DESIGN.md's Do's and Don'ts and the section for that component (the whole file is 61 KB). All design tokens live in **one** `:root` block at the top of `<style>` (merged from 6 blocks on 23 Sep 2026, every value unchanged); add new tokens there, never open a second `:root`. `--ui-muted: #516661` and `--brand-pink-soft: #EFA9BB` came from the WCAG AA pass — don't roll them back. Legacy names (`--navy` `--accent` `--muted` …) are still used by early rules and now point at the brand.
- Bilingual: the `I18N` dictionary (selector → EN/TH) sits at the end of `<script>` in index.html — adding, moving or editing page copy means updating its pair too, nth-child selectors above all; `#articles` is untranslated on purpose. Thai `aria-label` / `alt` / `title` need a pair in `I18N_ATTR` (it takes the first `querySelector` match only, so the selector must be unique), except buttons whose label changes with state: they switch language in their own script. CI checks this.

## File layout — where a new file goes

**Where anything already is: `README.md`**, the owner's map in Thai (page sections, articles, films, picture names). A new page, section, article, film or folder gets its row there in the same change; `links.yml` checks its links.

Every committed file is served as a real URL on jwicconsulting.com, except folders starting with `_` or `.` and what `_config.yml` excludes. **Never move or rename an existing file** — links already shared would break.

| Kind of file | Goes to |
|---|---|
| New article | `articles/`, made with skill `site-article` |
| Page of another product (own folder so the URL is `/<product>/`) | `dynamics-365-sales/` · its pictures `img/sales-*`, film `video/sales.*`, share image `img/og/dynamics-365-sales.png` from `.claude/skills/run-promote-site/og-sales.html` · a new product page goes into `PRODUCT_PAGES` in page-checks.mjs, both workflows, `sitemap.xml` and `llms.txt` |
| Images on the page | `img/` (logo/brand → `img/brand/`, badges and certificates → `img/credentials/`) |
| Unwatermarked source images | `img/originals/` — gitignored, never commit them to the host |
| Original certificate PDFs | `credentials/` |
| CSS shared by several pages | `css/` |
| Fonts (self-hosted woff2 + `OFL.txt`) | `css/fonts/` — the same set Google Fonts serves; `@font-face` declared at the top of index.html's `<style>` and of `css/article.css` |
| Festival pieces in the hero (HTML fragments that both pages fetch on the festival's dates, see `SEASONS`; built from `D:\JHStudio\season-src`, never edited here) | `season/<id>.html`, pictures in `img/season/` · `robots.txt` keeps `season/` out of search · the lion in `img/season/` (no scene uses it since 1 Jan 2027) is under the Lottie Simple License: the comment with the licence text stays in the file |
| JS shared by several pages (only `js/article.js` today = cookie bar + GA for articles and the Sales page) | `js/` |
| Article share image (og:image) 1200×630 | `img/og/` — made with `node .claude/skills/run-promote-site/og.mjs` |
| Home page share image (og:image) 1200×630 | `img/og/home.png` — rendered from `.claude/skills/run-promote-site/og-home.html` (command in its header); og.mjs leaves it alone · `img/jh-poster.png` is no longer the share image but must not be deleted (old links still point at it) |
| Pages + Pages system files (`index.html` `404.html` `CNAME` `_config.yml` `robots.txt` `sitemap.xml` `llms.txt` `favicon.ico` `style.css`, and the print pages `poster.html` `banner.html` `flyer-overview.html` `flyer-implementation.html`) | root — only these; no new root file unless it is a real page |
| Internal notes at the root (`README.md` `CLAUDE.md` `DESIGN.md` `PRODUCT.md` `JH-Site.code-workspace`) | listed under `exclude` in `_config.yml` (21 Oct 2026) — without it Pages served them as files and rendered the Markdown ones as `/CLAUDE.html` `/PRODUCT.html` `/DESIGN.html`. A new internal file at the root goes on that list too |
| Presales (PowerPoint decks + scripts) | **not in this repo any more** — moved to JWIC, see "Folders starting with `_`" below |
| Plans and site reviews (not published) | `_plans/`, moved to `_plans/done/` once finished; a section taken off the page or parked goes to `_plans/shelf/<id>/` — the `_` prefix keeps Jekyll from serving it (see the `.nojekyll` section below) |
| Web films and posters | `video/` — raw captures (`video/raw/`) are gitignored, never commit them; the Remotion project that makes the films is its own private repo, `D:\JHStudio` |
| Help, support, privacy and licence pages of the BC app (English, linked from its Marketplace listing) | `thai-localization/` — neither CI workflow checks it |
| Temporary screenshot/test output | `output/`, `.playwright-cli/` — gitignored, always safe to delete |

## Photo credits

The people photos in `#features` and most article thumbnails come from [Pexels](https://www.pexels.com/license/) and [Unsplash](https://unsplash.com/license) — both free for commercial use with no credit required; sources kept here so they aren't lost.

Unsplash+ (Getty) images fail to load (403), which works as a built-in license filter:

| File | Source |
|---|---|
| `feat-vat.webp` | Pexels 259139 |
| `feat-wht.webp` | Pexels 8111853 |
| `feat-stock.webp` | Pexels 4483941 |
| `feat-docs.webp` | Unsplash `7b_9cHdKgFg` |
| `feat-messenger.webp` | supplied by the owner (rights confirmed) |
| `why-person.webp` | supplied by the owner (rights confirmed) |
| `feat-api.webp` | Pexels 36706460 |
| `consult-meeting.webp` | Pexels 7643897 (no longer on the page, kept for old links) |
| `pricing-consultation.webp` | (already in the project) |
| `thumbs/article-<slug>.webp` (list in `#articles`) | Pexels: accounting-to-erp 17018372, nav-to-business-central 13062567, success-by-design 7643897, localization-thailand 2436004, billing-note-billing-day 9810172, cost-traceability 9594416, fixed-asset-register-stock-card 28929513, bank-reconciliation-copilot 7821553, bot-exchange-rate-api 35404568; the four sales articles are soco-st scenes (next row); the other four are crops of our own screens and forms |
| `article-sales-<scene>.webp` (the four sales articles) and `sales-article-<slug>.webp` (their covers on the Sales page), and their `thumbs/article-<slug>.webp` | people from https://soco-st.com: free for commercial use, no credit needed, no face edits, no use in an image generator, no redistribution of the files. Only composed scenes are committed, never a source SVG |

Every file went through `ffmpeg -vf "eq=brightness=..:saturation=1.18.."` to brighten it before the WebP conversion.

`img/credentials/dbd-registered.png` is a copy of the DBD badge, used in slides and as the **fallback when the DBD server is down** (`onerror` on the `.dbd` `<img>`). **The page must keep hotlinking from `dbdregistered.dbd.go.th` as the primary** — never make the copy primary; the badge link must always point at DBD's verification page.

## Folders starting with `_` — not published

**GitHub Pages' Jekyll does not serve folders starting with `_`**, so nothing in `_plans/` becomes a public URL.
⚠ **Never add `.nojekyll` at the root**: it turns Jekyll off entirely, and every `_` folder (and every file `_config.yml` excludes) becomes loadable from jwicconsulting.com at once.
Presales (the former `_presales/`) lives in `D:\BC\Project\JWIC\docs\JWIC\Presentation`. Its scripts still read images from this repo's `img/` (`imgRoot` in `build/deck-core.json`): moving or renaming an image in `img/` means fixing it there too.

## worker/ — proxy to the Revenue Department VAT Service (Cloudflare Worker `jwic-vat`)

- `#vat-service` on the live site calls `https://api.jwicconsulting.com/vat` (the worker's custom domain in `worker/wrangler.toml`) cross-origin, relying on CORS in `vat-proxy.js` · run locally (localhost) it calls `https://jwic-vat.jwic.workers.dev` instead (or `?vat=<url>`) · CSP `connect-src` must list both hosts.
- ⚠ **The `www` and apex records in Cloudflare must always be grey-cloud (DNS only)** — GitHub Pages can renew its Let's Encrypt cert only while DNS points straight at it. The old route `www.jwicconsulting.com/api/vat*` needed orange cloud on www, so the cert could not renew (status `bad_authz`), expired on 18 Oct 2026, and Cloudflare Full (strict) answered 526 for the whole site; hence the `api` subdomain.
- Cert status on GitHub: `gh api repos/JWIC-Consulting/JHSite/pages --jq .https_certificate` · worker check: `curl -s "https://api.jwicconsulting.com/vat?tin=0105558000123"` returning JSON that starts `{"ok"` = working.
- Limit 20 requests/minute/IP (`[[unsafe.bindings]]` named RL) · the Revenue Department account goes in via `npx wrangler secret put RD_USER`, never in code — every file in `worker/` is a public URL.

## CI

- `links.yml` — internal links/images don't 404 (lychee offline) · a new `/#section` link in an article needs that section name added to `--exclude`.
- `page-checks.yml` — html-validate (rules in `.github/htmlvalidate.json`) + the page opened in real Chrome by `.github/scripts/page-checks.mjs`: console/CSP errors, horizontal scroll, nav bar wrapping to two rows, dead I18N selectors, Thai text or Thai aria-label/alt left in EN mode, `#pricing` copy overflowing or needing `.wrap-rescue`, buttons under 24px, menu links that stop off their section, mobile page length, CTA/other articles in every article, printed page count — run locally: `npm i --no-save --prefix .github/scripts playwright-core && node .github/scripts/page-checks.mjs`. CI does not gate the deploy: Pages publishes `main` even when a check is red, so run this before a push to `main`.
